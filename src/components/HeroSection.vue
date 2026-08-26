<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, onUnmounted, ref } from 'vue';
import { ArrowRight, Phone, Sparkles } from '@lucide/vue';
import { animate, scroll, stagger } from 'motion';
import { hero3dConfig } from '../config/hero3dConfig';
import { siteConfig } from '../config/siteConfig';

const Hero3DScene = defineAsyncComponent(() => import('./Hero3DScene.vue'));
const emit = defineEmits<{ 'open-quote': [] }>();
const hero = ref<HTMLElement>();
const scene3d = ref<{ play: () => void }>();
const loaderVisible = ref(true);
const modelReady = ref(false);
const modelFailed = ref(false);
const modelLoadProgress = ref(0);
const backgroundReady = ref(false);
const loaderPercent = computed(() => Math.min(100, Math.round(modelLoadProgress.value * 0.85 + (backgroundReady.value ? 15 : 0))));
let motionControls: Array<{ stop: () => void }> = [];
let scrollCleanups: Array<() => void> = [];
let assetFallbackTimer: number | undefined;
let loaderReadyTimer: number | undefined;
let previousRootOverflow = '';
const loaderStartedAt = performance.now();

function unlockMobileSite() {
  document.documentElement.style.overflow = previousRootOverflow;
}

function playHeroEntrance() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !hero.value) return;
  const titleLines = hero.value.querySelectorAll<HTMLElement>('.hero-title-line');
  const lead = hero.value.querySelector<HTMLElement>('.hero-lead');
  const actions = hero.value.querySelectorAll<HTMLElement>('.hero-actions, .hero-metric');
  const model = hero.value.querySelector<HTMLElement>('.hero-model-shell');
  const auroraPaths = hero.value.querySelectorAll<SVGPathElement>('.hero-road-glow, .hero-aurora-core');
  const header = document.querySelector<HTMLElement>('.as-header');
  const compactPortrait = window.innerWidth < 768
    || (window.innerWidth <= 1180 && window.innerHeight > window.innerWidth);
  const entrance = compactPortrait
    ? hero3dConfig.animation.entrance.mobile
    : window.innerWidth < 1024
      ? hero3dConfig.animation.entrance.tablet
      : hero3dConfig.animation.entrance.desktop;
  if (header) motionControls.push(animate(header, { y: [-18, 0], opacity: [0, 1] }, { duration: 0.62, ease: [0.16, 1, 0.3, 1] }));
  motionControls.push(animate(titleLines, { y: ['110%', '0%'], rotateX: [-18, 0], opacity: [0, 1] }, { duration: 0.9, delay: stagger(0.09, { startDelay: 0.24 }), ease: [0.16, 1, 0.3, 1] }));
  if (lead) motionControls.push(animate(lead, { y: [22, 0], opacity: [0, 1] }, { duration: 0.62, delay: 0.52, ease: [0.16, 1, 0.3, 1] }));
  motionControls.push(animate(actions, { y: [18, 0], opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.09, { startDelay: 0.68 }), ease: [0.16, 1, 0.3, 1] }));
  motionControls.push(animate(auroraPaths, { pathLength: [0, 1], opacity: [0, 0.88] }, { duration: 1.45, delay: stagger(0.08), ease: [0.16, 1, 0.3, 1] }));
  if (model) motionControls.push(animate(model, {
    x: [entrance.x, entrance.midX, '0%'],
    y: [entrance.y, entrance.midY, '0%'],
    scale: [entrance.scale, entrance.midScale, 1],
    rotateZ: [entrance.rotationZ, entrance.midRotationZ, 0],
    opacity: [0, 0.68, 1],
  }, { duration: hero3dConfig.animation.entrance.duration, delay: 0.18, ease: [0.16, 1, 0.3, 1] }));
}

function startHeroExperience() {
  loaderVisible.value = false;
  unlockMobileSite();

  if (modelFailed.value) {
    playHeroEntrance();
    return;
  }

  scene3d.value?.play();
  playHeroEntrance();
}

function dismissLoader() {
  window.clearTimeout(assetFallbackTimer);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    startHeroExperience();
    return;
  }
  const loader = document.querySelector<HTMLElement>('.app-loader');
  if (!loader) return startHeroExperience();
  const control = animate(loader, { opacity: 0, scale: 1.018 }, { duration: 0.52, ease: [0.65, 0, 0.35, 1] });
  motionControls.push(control);
  control.finished.then(startHeroExperience);
}

function maybeDismissLoader() {
  if (!loaderVisible.value || !modelReady.value || !backgroundReady.value || loaderReadyTimer) return;
  const remaining = Math.max(0, 900 - (performance.now() - loaderStartedAt));
  loaderReadyTimer = window.setTimeout(dismissLoader, remaining);
}

function handleModelLoaded() {
  modelReady.value = true;
  modelLoadProgress.value = 100;
  maybeDismissLoader();
}

function handleModelProgress(value: number) {
  modelLoadProgress.value = Math.max(modelLoadProgress.value, value);
}

function handleModelError() {
  modelFailed.value = true;
  modelReady.value = true;
  modelLoadProgress.value = 100;
  maybeDismissLoader();
}

onMounted(() => {
  if (!hero.value) return;
  previousRootOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  const background = new Image();
  background.onload = () => {
    backgroundReady.value = true;
    maybeDismissLoader();
  };
  background.onerror = () => {
    backgroundReady.value = true;
    maybeDismissLoader();
  };
  background.src = hero3dConfig.assets.background;

  assetFallbackTimer = window.setTimeout(() => {
    backgroundReady.value = true;
    if (!modelReady.value) {
      modelFailed.value = true;
      modelReady.value = true;
      modelLoadProgress.value = 100;
    }
    maybeDismissLoader();
  }, 20000);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    const loaderAurora = document.querySelector<SVGSVGElement>('.loader-aurora');
    const strands = document.querySelectorAll<SVGPathElement>('.loader-aurora-strand');
    if (loaderAurora) motionControls.push(animate(loaderAurora, {
      rotate: [-1.5, 1.5, -1.5],
      scale: [0.96, 1.025, 0.96],
    }, { duration: 5.6, repeat: Infinity, ease: 'easeInOut' }));
    motionControls.push(animate(strands, {
      pathLength: [0, 0.72, 1],
      opacity: [0, 0.94, 0.22],
      strokeWidth: [1.1, 2.35, 1.2],
    }, {
      duration: 2.35,
      delay: stagger(0.16),
      repeat: Infinity,
      repeatDelay: 0.08,
      ease: [0.16, 1, 0.3, 1],
    }));
  }

  if (!reducedMotion) {
    const background = hero.value.querySelector<HTMLElement>('.hero-background-image');
    const summerLight = hero.value.querySelector<HTMLElement>('.hero-summer-light');
    const model = hero.value.querySelector<HTMLElement>('.hero-model-shell');
    const roadGlows = hero.value.querySelectorAll<SVGPathElement>('.hero-road-glow');
    const auroraCores = hero.value.querySelectorAll<SVGPathElement>('.hero-aurora-core');
    if (background) {
      const control = animate(background, { y: ['0%', '8%'], scale: [1, 1.08] }, { ease: 'linear' });
      motionControls.push(control);
      scrollCleanups.push(scroll(control, { target: hero.value, offset: ['start start', 'end start'] }));
    }
    if (model) {
      const control = animate(model, { y: [0, 56] }, { ease: 'linear' });
      motionControls.push(control);
      scrollCleanups.push(scroll(control, { target: hero.value, offset: ['start start', 'end start'] }));
    }
    if (summerLight) motionControls.push(animate(summerLight, { opacity: [0.72, 0.88, 0.72] }, { duration: 10, repeat: Infinity, ease: 'easeInOut' }));
    motionControls.push(animate(roadGlows, { opacity: [0.3, 0.56, 0.3] }, { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }));
    motionControls.push(animate(auroraCores, { opacity: [0.58, 0.92, 0.68] }, { duration: 4.8, delay: stagger(0.55), repeat: Infinity, ease: 'easeInOut' }));
  }
});

onUnmounted(() => {
  window.clearTimeout(assetFallbackTimer);
  window.clearTimeout(loaderReadyTimer);
  unlockMobileSite();
  scrollCleanups.forEach((cleanup) => cleanup());
  motionControls.forEach((control) => control.stop());
  scrollCleanups = [];
  motionControls = [];
});
</script>

<template>
  <div v-if="loaderVisible" class="app-loader fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#05171F]" role="status" aria-live="polite" :aria-label="`Loading Auto Scrappers experience: ${loaderPercent}%`">
    <svg class="loader-aurora" viewBox="0 0 420 220" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="loader-strand-a" x1="40" y1="35" x2="380" y2="185" gradientUnits="userSpaceOnUse">
          <stop stop-color="#A56CFF" stop-opacity="0" />
          <stop offset=".34" stop-color="#5CE8FF" />
          <stop offset=".68" stop-color="#C6FF58" />
          <stop offset="1" stop-color="#4FFFC3" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="loader-strand-b" x1="40" y1="185" x2="380" y2="35" gradientUnits="userSpaceOnUse">
          <stop stop-color="#4FFFC3" stop-opacity="0" />
          <stop offset=".32" stop-color="#C6FF58" />
          <stop offset=".7" stop-color="#A56CFF" />
          <stop offset="1" stop-color="#5CE8FF" stop-opacity="0" />
        </linearGradient>
        <filter id="loader-aurora-glow" x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter="url(#loader-aurora-glow)" stroke-linecap="round">
        <path class="loader-aurora-strand" d="M22 155 C88 34 152 196 214 105 C270 22 320 171 398 64" stroke="url(#loader-strand-a)" />
        <path class="loader-aurora-strand" d="M18 75 C92 187 151 28 215 111 C280 195 329 38 402 148" stroke="url(#loader-strand-b)" />
        <path class="loader-aurora-strand" d="M36 116 C108 48 155 166 211 108 C274 43 321 145 384 100" stroke="url(#loader-strand-a)" />
        <path class="loader-aurora-strand" d="M44 178 C123 93 156 88 211 112 C264 136 308 128 376 42" stroke="url(#loader-strand-b)" />
      </g>
    </svg>
  </div>

  <section ref="hero" id="hero" class="hero-section relative -mt-[60px] h-[100svh] min-h-0 overflow-hidden bg-[#071A22] text-white sm:-mt-[70px]">
    <div class="hero-background-image absolute -inset-[2%] bg-cover" :style="{ backgroundImage: `url('${hero3dConfig.assets.background}')` }" />
    <div class="hero-summer-light pointer-events-none absolute -inset-[5%]" />
    <div class="hero-readability-overlay pointer-events-none absolute inset-0" />
    <svg class="hero-neon-road pointer-events-none absolute inset-0" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id="hero-road-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id="hero-road-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="940">
          <stop offset="0" stop-color="#A979FF" stop-opacity="0" />
          <stop offset=".12" stop-color="#A56CFF" stop-opacity=".65" />
          <stop offset=".34" stop-color="#5CE8FF" stop-opacity=".92" />
          <stop offset=".56" stop-color="#C6FF58" stop-opacity="1" />
          <stop offset=".74" stop-color="#4FFFC3" stop-opacity=".8" />
          <stop offset=".9" stop-color="#B26CFF" stop-opacity=".45" />
          <stop offset="1" stop-color="#B071FF" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g stroke-linecap="round" stroke-linejoin="round">
        <path class="hero-road-glow" d="M 1408 616 C 1325 620 1265 675 1188 676 C 1090 676 1050 730 958 748 C 850 770 770 820 690 850 C 645 867 606 892 566 922" fill="none" stroke="url(#hero-road-gradient)" stroke-width="26" filter="url(#hero-road-blur)" opacity=".38" />
        <path class="hero-road-glow" d="M 1419 619 C 1340 640 1290 693 1210 700 C 1122 708 1085 760 1020 788 C 960 814 945 868 926 923" fill="none" stroke="url(#hero-road-gradient)" stroke-width="26" filter="url(#hero-road-blur)" opacity=".38" />
        <path d="M 1408 616 C 1325 620 1265 675 1188 676 C 1090 676 1050 730 958 748 C 850 770 770 820 690 850 C 645 867 606 892 566 922" fill="none" stroke="url(#hero-road-gradient)" stroke-width="7" opacity=".38" />
        <path d="M 1419 619 C 1340 640 1290 693 1210 700 C 1122 708 1085 760 1020 788 C 960 814 945 868 926 923" fill="none" stroke="url(#hero-road-gradient)" stroke-width="7" opacity=".38" />
        <path class="hero-aurora-core" d="M 1408 616 C 1325 620 1265 675 1188 676 C 1090 676 1050 730 958 748 C 850 770 770 820 690 850 C 645 867 606 892 566 922" fill="none" stroke="url(#hero-road-gradient)" stroke-width="1.6" opacity=".82" />
        <path class="hero-aurora-core" d="M 1419 619 C 1340 640 1290 693 1210 700 C 1122 708 1085 760 1020 788 C 960 814 945 868 926 923" fill="none" stroke="url(#hero-road-gradient)" stroke-width="1.6" opacity=".82" />
      </g>
    </svg>

    <div class="hero-layout site-container relative grid h-full px-4 sm:px-6 lg:grid-cols-[55%_45%] lg:items-center lg:gap-0 lg:px-8">
      <div class="hero-copy relative z-20 lg:max-w-2xl">
        <h1 class="hero-title max-w-3xl font-black leading-[.92] tracking-[-.06em]">
          <span class="block overflow-hidden pb-1"><span class="hero-title-line block">OLD CARS.</span></span>
          <span class="block overflow-hidden pb-2"><span class="hero-title-line block text-[#A7D52C]">NEW VALUE.</span></span>
        </h1>

        <p class="hero-lead mt-6 max-w-xl text-base leading-7 text-white/68 sm:text-lg">We recover unwanted vehicles, pay you on pickup and return every usable part to the road or recycling stream.</p>

        <div class="hero-actions mt-7 flex items-center gap-3">
          <button class="group flex h-13 cursor-pointer items-center rounded-[14px] bg-[#A7D52C] px-6 text-sm font-black text-[#071A22] shadow-[0_12px_36px_rgba(167,213,44,.2)] transition-colors duration-200 hover:bg-[#B8EB3C]" @click="emit('open-quote')"><Sparkles class="mr-2 h-4 w-4" />GET MY SCRAP VALUE<ArrowRight class="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" /></button>
          <a :href="`tel:${siteConfig.contact.phoneRaw}`" class="flex h-13 items-center rounded-[14px] bg-[#153744] px-5 text-sm font-extrabold text-white transition-colors duration-200 hover:bg-[#1C4655]"><Phone class="mr-2 h-4 w-4 text-[#A7D52C]" />{{ siteConfig.contact.phoneFormatted }}</a>
        </div>

        <div class="hero-metrics mt-7 flex items-start gap-10 sm:gap-16">
          <div class="hero-metric">
            <strong class="block text-2xl font-black text-[#B7E942] sm:text-3xl">$0</strong>
            <span class="mt-1.5 block text-[9px] font-black uppercase tracking-[.17em] text-white/48">Pickup cost</span>
          </div>
          <div class="hero-metric">
            <strong class="block text-2xl font-black text-[#B7E942] sm:text-3xl">Same day</strong>
            <span class="mt-1.5 block text-[9px] font-black uppercase tracking-[.17em] text-white/48">GTA pickup</span>
          </div>
        </div>
      </div>

      <div class="hero-model-shell relative z-10 mx-auto h-full w-full min-w-0 max-w-[760px] overflow-visible lg:max-w-none">
        <Hero3DScene ref="scene3d" :autoplay="false" @loaded="handleModelLoaded" @progress="handleModelProgress" @error="handleModelError" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.loader-aurora {
  width: min(72vw, 430px);
  overflow: visible;
  filter: saturate(1.12);
  will-change: transform;
}
.loader-aurora-strand {
  vector-effect: non-scaling-stroke;
  will-change: opacity, stroke-width;
}
.hero-section { padding: 80px 0 12px; }
.hero-layout { grid-template-rows: auto minmax(0, 1fr); }
.hero-title {
  font-size: clamp(2.65rem, 13vw, 4.2rem);
  letter-spacing: -.055em;
}
.hero-model-shell { min-height: 0; }
.hero-background-image {
  background-position: center 62%;
  filter: saturate(1.08) brightness(1.04) contrast(1.02) sepia(.035);
}
.h-13 { height: 3.25rem; }

.hero-neon-road {
  z-index: 5;
  width: 100%;
  height: 100%;
  overflow: visible;
  mix-blend-mode: screen;
  opacity: .86;
  mask-image: linear-gradient(to bottom, transparent 35%, #000 49%, #000 100%);
}

.hero-summer-light {
  background:
    radial-gradient(circle at 72% 18%, rgba(255, 226, 163, .42), transparent 32%),
    linear-gradient(180deg, rgba(91, 188, 255, .12) 0%, rgba(255, 209, 139, .22) 62%, rgba(255, 153, 72, .16) 100%);
  mix-blend-mode: soft-light;
  opacity: .78;
  transform-origin: 72% 30%;
  will-change: transform, opacity;
}

.hero-readability-overlay {
  background:
    linear-gradient(90deg, rgba(3, 17, 22, .84) 0%, rgba(3, 17, 22, .58) 38%, rgba(3, 17, 22, .05) 69%, rgba(3, 17, 22, .16) 100%),
    linear-gradient(180deg, rgba(2, 16, 22, .04) 0%, rgba(2, 16, 22, .01) 56%, rgba(2, 16, 22, .3) 100%);
}

@media (max-width: 767px) {
  .hero-background-image { background-position: 64% 54%; }
  .hero-summer-light { opacity: .7; }
  .hero-readability-overlay {
    background: linear-gradient(180deg, rgba(3, 17, 22, .12) 0%, rgba(3, 17, 22, .22) 42%, rgba(3, 17, 22, .88) 70%, rgba(3, 17, 22, .94) 100%);
  }
  .hero-neon-road { opacity: .68; }
  .hero-layout { display: block; }
  .hero-copy { width: 100%; }
  .hero-model-shell {
    position: absolute;
    right: -15%;
    bottom: -9svh;
    left: -15%;
    width: auto;
    height: 52svh;
    max-width: none;
    margin: 0;
    pointer-events: none;
  }
  .hero-title { font-size: clamp(2.35rem, 12vw, 3.35rem); }
  .hero-lead { margin-top: .8rem; font-size: .82rem; line-height: 1.3rem; }
  .hero-actions { margin-top: .8rem; gap: .45rem; }
  .hero-actions > * { height: 2.65rem; min-width: 0; padding-inline: .72rem; font-size: .64rem; }
  .hero-actions > button { flex: 1 1 auto; }
  .hero-actions > a { flex: 0 1 auto; }
  .hero-actions svg { width: .8rem; height: .8rem; }
  .hero-metrics { margin-top: .8rem; }
}

@media (min-width: 768px) {
  .hero-section { padding: 126px 0 18px; }
  .hero-title { font-size: clamp(3.5rem, 8.4vh, 5.8rem); }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .hero-layout {
    grid-template-columns: 55% 45%;
    grid-template-rows: minmax(0, 1fr);
    align-items: center;
  }
  .hero-copy {
    grid-column: 1;
    width: 100%;
    max-width: none;
    padding-right: 1.25rem;
  }
  .hero-title { font-size: clamp(3.15rem, 7.4vw, 4.2rem); }
  .hero-lead { font-size: .95rem; line-height: 1.55rem; }
  .hero-actions { gap: .55rem; }
  .hero-actions > * { padding-inline: .9rem; font-size: .7rem; }
  .hero-model-shell {
    position: absolute;
    top: -126px;
    right: 0;
    bottom: -18px;
    width: 45%;
    height: auto;
    max-width: none;
  }
}

@media (min-width: 768px) and (max-width: 1180px) and (orientation: portrait) {
  .hero-section { padding: 112px 0 16px; }
  .hero-layout { display: block; }
  .hero-copy {
    width: 100%;
    max-width: 42rem;
    padding-right: 0;
  }
  .hero-title { font-size: clamp(3.6rem, 9vw, 5rem); }
  .hero-lead {
    max-width: 38rem;
    margin-top: 1rem;
  }
  .hero-actions { margin-top: 1rem; }
  .hero-metrics { margin-top: 1rem; }
  .hero-model-shell {
    position: absolute;
    top: auto;
    right: -9%;
    bottom: -8svh;
    left: -9%;
    width: auto;
    height: 53svh;
    max-width: none;
  }
}

@media (min-width: 1024px) and (orientation: landscape), (min-width: 1181px) {
  .hero-section { padding: 112px 0 20px; }
  .hero-layout { grid-template-rows: minmax(0, 1fr); }
  .hero-copy {
    grid-column: 1;
    width: 100%;
    max-width: none;
    padding-right: clamp(2rem, 4vw, 4.5rem);
    padding-bottom: clamp(0rem, 4vh, 2.5rem);
  }
  .hero-title,
  .hero-lead { width: 100%; }
  .hero-title { max-width: none; }
  .hero-lead { max-width: 32rem; }
  .hero-model-shell {
    position: absolute;
    top: -112px;
    right: 0;
    bottom: -20px;
    left: 0;
    height: auto;
    width: 100%;
    max-width: none;
    max-height: none;
  }
  .hero-lead { margin-top: clamp(.9rem, 2.2vh, 1.5rem); }
  .hero-actions { margin-top: clamp(1rem, 2.5vh, 1.75rem); }
  .hero-metrics { margin-top: clamp(.9rem, 2.4vh, 1.75rem); }
}

@media (max-height: 650px) and (max-width: 767px) {
  .hero-section { padding-top: 101px; padding-bottom: 7px; }
  .hero-title { font-size: clamp(2rem, 10.5vw, 2.6rem); }
  .hero-lead { margin-top: .5rem; font-size: .73rem; line-height: 1.08rem; }
  .hero-actions { margin-top: .5rem; }
  .hero-actions > * { height: 2.3rem; }
  .hero-metrics { margin-top: .5rem; }
  .hero-metric strong { font-size: 1.15rem; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-title-line, .hero-model-shell, .hero-background-image, .hero-summer-light { transform: none !important; }
}
</style>
