<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { gsap } from 'gsap';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { hero3dConfig as config } from '../config/hero3dConfig';

const props = withDefaults(defineProps<{ autoplay?: boolean }>(), { autoplay: true });
const emit = defineEmits<{
  loaded: [motionName: string];
  progress: [value: number];
  'animation-complete': [];
  error: [message: string];
}>();

const stage = ref<HTMLDivElement>();
const progress = ref(0);
const loading = ref(true);
const failed = ref(false);

let renderer: THREE.WebGLRenderer | undefined;
let scene: THREE.Scene | undefined;
let camera: THREE.PerspectiveCamera | undefined;
let modelGroup: THREE.Group | undefined;
let motionRig: THREE.Group | undefined;
let pointerRig: THREE.Group | undefined;
let modelFitGroup: THREE.Group | undefined;
let loadedModel: THREE.Object3D | undefined;
let rawModelSize: THREE.Vector3 | undefined;
let rawModelCenter: THREE.Vector3 | undefined;
let particles: THREE.Points | undefined;
let idleTimeline: gsap.core.Timeline | undefined;
let particleTween: gsap.core.Tween | undefined;
let wheelTweens: gsap.core.Tween[] = [];
let wheelNodes: Array<{ pivot: THREE.Group; axis: 'x' | 'y' | 'z' }> = [];
let animationFrame = 0;
let resizeObserver: ResizeObserver | undefined;
let intersectionObserver: IntersectionObserver | undefined;
let visible = true;
let lastTime = performance.now();
let lastRenderTime = 0;
let elapsed = 0;
const pointer = new THREE.Vector2();
const targetPointer = new THREE.Vector2();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const toRadians = THREE.MathUtils.degToRad;

function isMobileViewport() {
  return window.innerWidth < 768;
}

function isPortraitTablet() {
  return window.innerWidth >= 768 && window.innerWidth <= 1180 && window.innerHeight > window.innerWidth;
}

function isCompactViewport() {
  return isMobileViewport() || isPortraitTablet();
}

function viewportModelSettings() {
  if (isCompactViewport()) return config.model.mobile;
  if (window.innerWidth < 1024) return config.model.tablet;
  return config.model;
}

function applyResponsiveTransform() {
  if (!modelGroup) return;
  const settings = viewportModelSettings();
  modelGroup.position.set(settings.position.x, settings.position.y, settings.position.z);
  modelGroup.rotation.set(
    toRadians(settings.rotation.x),
    toRadians(settings.rotation.y),
    toRadians(settings.rotation.z),
  );
}

function fitModelToViewport() {
  if (!loadedModel || !modelFitGroup || !rawModelSize || !rawModelCenter || !camera) return;
  const settings = viewportModelSettings();
  const distance = Math.abs(camera.position.z - config.camera.lookAt.z);
  const visibleHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * distance;
  const visibleWidth = visibleHeight * camera.aspect;
  const usableRatio = 1 - settings.fitPadding * 2;
  const scaleByHeight = (visibleHeight * usableRatio) / Math.max(rawModelSize.y, 0.001);
  const scaleByWidth = (visibleWidth * usableRatio) / Math.max(rawModelSize.x, 0.001);
  const scaleByTarget = settings.targetHeight / Math.max(rawModelSize.y, 0.001);
  const scaleMultiplier = 'scaleMultiplier' in settings ? settings.scaleMultiplier : config.model.scaleMultiplier;
  const fittedScale = Math.min(
    Math.min(scaleByHeight, scaleByWidth, scaleByTarget) * scaleMultiplier,
    settings.maxFitScale,
  );

  modelFitGroup.scale.setScalar(fittedScale);
  modelFitGroup.position.set(
    -rawModelCenter.x * fittedScale,
    -rawModelCenter.y * fittedScale,
    -rawModelCenter.z * fittedScale,
  );
}

function prepareWheelPivots(model: THREE.Object3D, wheels: THREE.Object3D[]) {
  model.updateMatrixWorld(true);
  wheelNodes = wheels.flatMap((wheel) => {
    const parent = wheel.parent;
    if (!parent) return [];

    const bounds = new THREE.Box3().setFromObject(wheel, true);
    const size = bounds.getSize(new THREE.Vector3());
    const centerInParent = parent.worldToLocal(bounds.getCenter(new THREE.Vector3()));
    const dimensions = { x: size.x, y: size.y, z: size.z };
    const axis = (Object.keys(dimensions) as Array<'x' | 'y' | 'z'>)
      .reduce((smallest, current) => dimensions[current] < dimensions[smallest] ? current : smallest, 'x');

    const pivot = new THREE.Group();
    pivot.name = `${wheel.name}_motionPivot`;
    pivot.position.copy(centerInParent);
    parent.add(pivot);
    pivot.attach(wheel);
    return [{ pivot, axis }];
  });
}

function stopContinuousMotion() {
  idleTimeline?.kill();
  idleTimeline = undefined;
  particleTween?.kill();
  particleTween = undefined;
  wheelTweens.forEach((tween) => tween.kill());
  wheelTweens = [];
}

function startContinuousMotion() {
  if (!motionRig || reducedMotion) return;
  stopContinuousMotion();
  const suspension = config.animation.suspension;
  idleTimeline = gsap.timeline({ repeat: -1, yoyo: true });
  idleTimeline.to(motionRig.position, {
    y: suspension.y,
    duration: suspension.duration,
    ease: 'sine.inOut',
  }, 0);
  idleTimeline.to(motionRig.rotation, {
    x: toRadians(suspension.rotationX),
    z: toRadians(suspension.rotationZ),
    duration: suspension.duration * 1.15,
    ease: 'sine.inOut',
  }, 0);

  wheelTweens = wheelNodes.map(({ pivot, axis }) => gsap.to(pivot.rotation, {
    [axis]: `-=${Math.PI * 2}`,
    duration: config.animation.wheels.duration,
    repeat: -1,
    ease: 'none',
  }));

  if (particles) {
    gsap.set(particles.position, { x: 0.8 });
    particleTween = gsap.to(particles.position, {
      x: -0.8,
      duration: 2.2,
      repeat: -1,
      ease: 'none',
    });
  }
}

function replay() {
  if (!motionRig) return;
  stopContinuousMotion();
  gsap.set(motionRig.position, { x: 0, y: 0, z: 0 });
  gsap.set(motionRig.rotation, { x: 0, y: 0, z: 0 });
  if (!reducedMotion) startContinuousMotion();
  emit('animation-complete');
}

function play() {
  replay();
}

async function warmupScene() {
  if (!renderer || !scene || !camera) return;
  try {
    await renderer.compileAsync(scene, camera);
  } catch {
    renderer.compile(scene, camera);
  }
  renderer.render(scene, camera);
  await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
  renderer.render(scene, camera);
  await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
}

function resize() {
  if (!stage.value || !renderer || !camera) return;
  const { width, height } = stage.value.getBoundingClientRect();
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  const pixelRatioCap = isCompactViewport()
    ? config.renderer.mobileMaxPixelRatio
    : window.innerWidth < 1024
      ? config.renderer.tabletMaxPixelRatio
      : config.renderer.maxPixelRatio;
  renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio, config.renderer.minPixelRatio), pixelRatioCap));
  if (particles) particles.visible = !isCompactViewport();
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  applyResponsiveTransform();
  fitModelToViewport();
}

function onPointerMove(event: PointerEvent) {
  if (!stage.value || reducedMotion || isCompactViewport()) return;
  const rect = stage.value.getBoundingClientRect();
  targetPointer.set(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -(((event.clientY - rect.top) / rect.height) * 2 - 1),
  );
}

function onPointerLeave() {
  targetPointer.set(0, 0);
}

function render(now: number) {
  animationFrame = window.requestAnimationFrame(render);
  if (!renderer || !scene || !camera || !visible) {
    lastTime = now;
    return;
  }

  const mobileFrameInterval = isCompactViewport() ? 1000 / 45 : 0;
  if (mobileFrameInterval && now - lastRenderTime < mobileFrameInterval) return;
  lastRenderTime = now;

  const delta = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  elapsed += delta;

  if (pointerRig && !reducedMotion) {
    pointer.lerp(targetPointer, config.interaction.damping);
    pointerRig.rotation.x = pointer.y * toRadians(config.interaction.pointerRotation.x);
    pointerRig.rotation.y = pointer.x * toRadians(config.interaction.pointerRotation.y);
    pointerRig.position.x = pointer.x * config.interaction.pointerPosition.x;
    pointerRig.position.y = pointer.y * config.interaction.pointerPosition.y;
  }

  if (particles && !reducedMotion) particles.rotation.z = Math.sin(elapsed * 0.26) * 0.035;
  renderer.render(scene, camera);
}

function disposeMaterial(material: THREE.Material) {
  Object.values(material).forEach((value) => {
    if (value instanceof THREE.Texture) value.dispose();
  });
  material.dispose();
}

onMounted(() => {
  if (!stage.value) return;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch {
    failed.value = true;
    loading.value = false;
    emit('error', 'WebGL is not available.');
    return;
  }

  renderer.setClearColor(0x000000, config.renderer.clearAlpha);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = config.renderer.exposure;
  stage.value.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(config.camera.fov, 1, config.camera.near, config.camera.far);
  camera.position.set(config.camera.position.x, config.camera.position.y, config.camera.position.z);
  camera.lookAt(config.camera.lookAt.x, config.camera.lookAt.y, config.camera.lookAt.z);

  scene.add(new THREE.HemisphereLight(config.lights.ambient.color, config.lights.ambient.groundColor, config.lights.ambient.intensity));

  const key = new THREE.DirectionalLight(config.lights.key.color, config.lights.key.intensity);
  key.position.set(config.lights.key.position.x, config.lights.key.position.y, config.lights.key.position.z);
  key.target.position.set(config.lights.key.target.x, config.lights.key.target.y, config.lights.key.target.z);
  scene.add(key.target);
  scene.add(key);

  const sky = new THREE.SpotLight(config.lights.sky.color, config.lights.sky.intensity, 0, toRadians(config.lights.sky.angle), config.lights.sky.penumbra, 0);
  sky.position.set(config.lights.sky.position.x, config.lights.sky.position.y, config.lights.sky.position.z);
  sky.target.position.set(config.lights.sky.target.x, config.lights.sky.target.y, config.lights.sky.target.z);
  scene.add(sky.target);
  scene.add(sky);

  const horizon = new THREE.SpotLight(config.lights.horizon.color, config.lights.horizon.intensity, 0, toRadians(config.lights.horizon.angle), config.lights.horizon.penumbra, 0);
  horizon.position.set(config.lights.horizon.position.x, config.lights.horizon.position.y, config.lights.horizon.position.z);
  horizon.target.position.set(config.lights.horizon.target.x, config.lights.horizon.target.y, config.lights.horizon.target.z);
  scene.add(horizon.target);
  scene.add(horizon);

  const rim = new THREE.DirectionalLight(config.lights.rim.color, config.lights.rim.intensity);
  rim.position.set(config.lights.rim.position.x, config.lights.rim.position.y, config.lights.rim.position.z);
  rim.target.position.set(config.lights.rim.target.x, config.lights.rim.target.y, config.lights.rim.target.z);
  scene.add(rim.target);
  scene.add(rim);

  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(56 * 3);
  for (let index = 0; index < 56; index += 1) {
    positions[index * 3] = (Math.random() - 0.5) * 10;
    positions[index * 3 + 1] = (Math.random() - 0.25) * 6;
    positions[index * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xb7e942, size: 0.022, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(particles);

  const manager = new THREE.LoadingManager();
  manager.onProgress = (_url, loaded, total) => {
    progress.value = Math.round((loaded / total) * 100);
    emit('progress', progress.value);
  };

  const loader = new GLTFLoader(manager);
  loader.load(
    config.assets.model,
    async (gltf) => {
      const model = gltf.scene;
      const wheelSources: THREE.Object3D[] = [];
      const maxAnisotropy = renderer?.capabilities.getMaxAnisotropy() ?? 1;
      model.traverse((child) => {
        if (/WheelStock_(FL|FR|RL|RR)$/i.test(child.name)) wheelSources.push(child);
        if (child instanceof THREE.Mesh) {
          child.frustumCulled = false;
          const materials = Array.isArray(child.material) ? child.material : [child.material];
          materials.forEach((material) => {
            if ('metalness' in material) material.metalness = Math.min(1, (material.metalness ?? 0) + 0.12);
            Object.values(material).forEach((value) => {
              if (!(value instanceof THREE.Texture)) return;
              value.anisotropy = maxAnisotropy;
              value.minFilter = THREE.LinearMipmapLinearFilter;
              value.magFilter = THREE.LinearFilter;
              value.generateMipmaps = true;
              value.needsUpdate = true;
            });
            material.needsUpdate = true;
          });
        }
      });
      prepareWheelPivots(model, wheelSources);

      const box = new THREE.Box3().setFromObject(model, true);
      rawModelSize = box.getSize(new THREE.Vector3());
      rawModelCenter = box.getCenter(new THREE.Vector3());
      loadedModel = model;

      modelGroup = new THREE.Group();
      motionRig = new THREE.Group();
      pointerRig = new THREE.Group();
      modelFitGroup = new THREE.Group();
      modelFitGroup.add(model);
      pointerRig.add(modelFitGroup);
      motionRig.add(pointerRig);
      modelGroup.add(motionRig);
      applyResponsiveTransform();
      scene!.add(modelGroup);
      fitModelToViewport();

      await warmupScene();
      loading.value = false;
      emit('loaded', 'tow-truck-drive');
      if (props.autoplay) play();
    },
    (event) => {
      if (!event.total) return;
      progress.value = Math.round((event.loaded / event.total) * 100);
      emit('progress', progress.value);
    },
    (error) => {
      failed.value = true;
      loading.value = false;
      emit('error', error instanceof ErrorEvent ? error.message : 'The 3D model could not be loaded.');
    },
  );

  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage.value);
  intersectionObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.02 });
  intersectionObserver.observe(stage.value);
  stage.value.addEventListener('pointermove', onPointerMove);
  stage.value.addEventListener('pointerleave', onPointerLeave);
  resize();
  animationFrame = window.requestAnimationFrame(render);
});

onUnmounted(() => {
  window.cancelAnimationFrame(animationFrame);
  stopContinuousMotion();
  resizeObserver?.disconnect();
  intersectionObserver?.disconnect();
  stage.value?.removeEventListener('pointermove', onPointerMove);
  stage.value?.removeEventListener('pointerleave', onPointerLeave);
  scene?.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
      object.geometry?.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach(disposeMaterial);
    }
  });
  renderer?.dispose();
  renderer?.domElement.remove();
});

defineExpose({ play, replay });
</script>

<template>
  <div ref="stage" class="hero-3d-stage relative h-full w-full" aria-label="Animated 3D tow truck">
    <div v-if="loading" class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
      <div class="h-1 w-28 overflow-hidden rounded-full bg-white/10"><div class="h-full rounded-full bg-[#A7D52C] shadow-[0_0_12px_rgba(167,213,44,.6)] transition-[width]" :style="{ width: `${progress}%` }" /></div>
    </div>
    <div v-if="failed" class="absolute inset-0 flex items-center justify-center text-xs font-bold text-white/45">3D preview unavailable</div>
  </div>
</template>

<style scoped>
.hero-3d-stage { min-width: 0; }
.hero-3d-stage :deep(canvas) { display: block; width: 100% !important; height: 100% !important; }
</style>
