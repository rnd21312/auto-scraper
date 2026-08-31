<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const canvas = ref<HTMLCanvasElement>();
let frame = 0;
let resizeObserver: ResizeObserver | undefined;
let removePointerListener: (() => void) | undefined;
let removeVisibilityListener: (() => void) | undefined;

const vertexShader = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * .5 + .5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = .52;
    mat2 rotation = mat2(.86, -.5, .5, .86);
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = rotation * p * 2.03 + 17.13;
      amplitude *= .5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    uv.x *= uResolution.x / max(uResolution.y, 1.0);
    vec2 mouse = uMouse;
    mouse.x *= uResolution.x / max(uResolution.y, 1.0);

    float t = uTime * .055;
    vec2 drift = vec2(-t * .18, t * .24);
    vec2 q = vec2(fbm(uv * 1.35 + drift), fbm(uv * 1.35 + vec2(4.7, 2.4) - drift));
    vec2 r = vec2(fbm(uv * 2.0 + q * 2.3 + vec2(1.7, 8.2) + drift),
                  fbm(uv * 2.0 + q * 2.0 + vec2(8.3, 2.8) - drift));

    vec2 delta = uv - mouse;
    float influence = exp(-dot(delta, delta) * 3.2);
    vec2 vortex = vec2(-delta.y, delta.x) * influence * .9;
    float smoke = fbm(uv * 2.25 + r * 2.75 + vortex + drift);
    smoke = smoothstep(.28, .88, smoke);

    vec3 paper = vec3(.925, .94, .932);
    vec3 silver = vec3(.52, .56, .54);
    vec3 green = vec3(.105, .29, .18);
    vec3 navy = vec3(.09, .115, .11);
    vec3 color = mix(paper, silver, smoke * .42);
    color = mix(color, green, smoothstep(.58, .91, smoke + q.x * .16) * .26);
    color = mix(color, navy, smoothstep(.72, 1.0, smoke + r.y * .12) * .2);
    float vignette = smoothstep(1.15, .18, length(vUv - .5));
    color = mix(paper, color, .7 + vignette * .3);
    gl_FragColor = vec4(color, 1.0);
  }
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

onMounted(() => {
  const target = canvas.value;
  if (!target) return;
  const gl = target.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) {
    target.classList.add('is-fallback');
    return;
  }

  const vertex = createShader(gl, gl.VERTEX_SHADER, vertexShader);
  const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const resolution = gl.getUniformLocation(program, 'uResolution');
  const mouseUniform = gl.getUniformLocation(program, 'uMouse');
  const timeUniform = gl.getUniformLocation(program, 'uTime');
  const pointer = { x: .72, y: .32, targetX: .72, targetY: .32 };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastFrame = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.floor(target.clientWidth * ratio));
    const height = Math.max(1, Math.floor(target.clientHeight * ratio));
    if (target.width !== width || target.height !== height) {
      target.width = width;
      target.height = height;
      gl.viewport(0, 0, width, height);
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    pointer.targetX = event.clientX / Math.max(window.innerWidth, 1);
    pointer.targetY = 1 - event.clientY / Math.max(window.innerHeight, 1);
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  removePointerListener = () => window.removeEventListener('pointermove', onPointerMove);
  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(target);
  resize();

  const render = (now: number) => {
    frame = requestAnimationFrame(render);
    if (document.hidden || (!reducedMotion && now - lastFrame < 33)) return;
    lastFrame = now;
    pointer.x += (pointer.targetX - pointer.x) * .045;
    pointer.y += (pointer.targetY - pointer.y) * .045;
    gl.uniform2f(resolution, target.width, target.height);
    gl.uniform2f(mouseUniform, pointer.x, pointer.y);
    gl.uniform1f(timeUniform, reducedMotion ? 5 : now * .001);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    if (reducedMotion) cancelAnimationFrame(frame);
  };
  frame = requestAnimationFrame(render);

  const onVisibility = () => {
    if (!document.hidden && !reducedMotion && !frame) frame = requestAnimationFrame(render);
  };
  document.addEventListener('visibilitychange', onVisibility);
  removeVisibilityListener = () => document.removeEventListener('visibilitychange', onVisibility);
});

onUnmounted(() => {
  cancelAnimationFrame(frame);
  resizeObserver?.disconnect();
  removePointerListener?.();
  removeVisibilityListener?.();
});
</script>

<template>
  <div class="fluid-smoke-layer" aria-hidden="true">
    <canvas ref="canvas" class="fluid-smoke-canvas" />
    <div class="fluid-smoke-grain" />
  </div>
</template>
