<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { animate, scroll } from 'motion';

const backLayer = ref<SVGSVGElement>();
const frontLayer = ref<SVGSVGElement>();
let motionControls: Array<{ stop: () => void }> = [];
let scrollCleanups: Array<() => void> = [];

onMounted(() => {
  const shell = backLayer.value?.parentElement;
  if (!shell || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const backPaths = backLayer.value!.querySelectorAll<SVGPathElement>('.journey-aurora-flow');
  const frontPaths = frontLayer.value!.querySelectorAll<SVGPathElement>('.journey-aurora-crossing');
  const backControl = animate(backPaths, { strokeDashoffset: [0, -1450] }, { ease: 'linear' });
  const frontControl = animate(frontPaths, { strokeDashoffset: [240, -1180], opacity: [0.08, 0.24] }, { ease: 'linear' });
  motionControls.push(backControl, frontControl);
  scrollCleanups.push(scroll(backControl, { target: shell, offset: ['start end', 'end start'] }));
  scrollCleanups.push(scroll(frontControl, { target: shell, offset: ['start end', 'end start'] }));
});

onUnmounted(() => {
  scrollCleanups.forEach((cleanup) => cleanup());
  motionControls.forEach((control) => control.stop());
  scrollCleanups = [];
  motionControls = [];
});
</script>

<template>
  <svg ref="backLayer" class="journey-aurora journey-aurora--back" viewBox="0 0 1440 9600" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="journey-aurora-spectrum" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#9F7BFF" />
        <stop offset=".28" stop-color="#52DDE8" />
        <stop offset=".56" stop-color="#B9E747" />
        <stop offset=".8" stop-color="#64DCC5" />
        <stop offset="1" stop-color="#A66FFF" />
      </linearGradient>
      <filter id="journey-aurora-soft" x="-35%" y="-10%" width="170%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".004 .012" numOctaves="2" seed="12" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="B" result="wave" />
        <feGaussianBlur in="wave" stdDeviation="9" />
      </filter>
    </defs>
    <path class="journey-aurora-flow" d="M 1310 -120 C 1210 360 310 420 190 980 S 1160 1590 1230 2180 S 180 2920 250 3650 S 1280 4370 1160 5160 S 110 5940 220 6680 S 1290 7430 1170 8250 S 240 9020 90 9780" />
    <path class="journey-aurora-flow journey-aurora-flow--secondary" d="M 1410 40 C 1110 520 430 650 390 1180 S 1280 1810 1050 2440 S 90 3150 410 3900 S 1330 4630 980 5380 S 70 6200 450 6940 S 1360 7660 900 8460 S 170 9180 330 9740" />
    <path class="journey-aurora-flow journey-aurora-flow--fine" d="M 1190 -40 C 1020 520 550 760 680 1320 S 1350 1910 930 2660 S 240 3430 610 4100 S 1200 4860 760 5600 S 290 6360 700 7140 S 1160 7900 680 8650 S 360 9310 540 9760" />
  </svg>

  <svg ref="frontLayer" class="journey-aurora journey-aurora--front" viewBox="0 0 1440 9600" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="journey-aurora-front-spectrum" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#A56CFF" />
        <stop offset=".36" stop-color="#5CE8FF" />
        <stop offset=".66" stop-color="#C6FF58" />
        <stop offset="1" stop-color="#64E4C8" />
      </linearGradient>
    </defs>
    <path class="journey-aurora-crossing" d="M 1310 -120 C 1210 360 310 420 190 980 S 1160 1590 1230 2180 S 180 2920 250 3650 S 1280 4370 1160 5160 S 110 5940 220 6680 S 1290 7430 1170 8250 S 240 9020 90 9780" />
    <path class="journey-aurora-crossing journey-aurora-crossing--offset" d="M 1410 40 C 1110 520 430 650 390 1180 S 1280 1810 1050 2440 S 90 3150 410 3900 S 1330 4630 980 5380 S 70 6200 450 6940 S 1360 7660 900 8460 S 170 9180 330 9740" />
    <path class="journey-aurora-crossing journey-aurora-crossing--fine" d="M 1190 -40 C 1020 520 550 760 680 1320 S 1350 1910 930 2660 S 240 3430 610 4100 S 1200 4860 760 5600 S 290 6360 700 7140 S 1160 7900 680 8650 S 360 9310 540 9760" />
  </svg>
</template>

<style scoped>
.journey-aurora {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
}

.journey-aurora--back { z-index: 0; opacity: .78; }
.journey-aurora--front { z-index: 20; mix-blend-mode: screen; }

.journey-aurora-flow {
  fill: none;
  stroke: url(#journey-aurora-spectrum);
  stroke-width: 13;
  stroke-linecap: round;
  stroke-dasharray: 420 74;
  opacity: .32;
  filter: none;
  vector-effect: non-scaling-stroke;
}

.journey-aurora-flow--secondary { stroke-width: 8; opacity: .3; stroke-dasharray: 280 120; }
.journey-aurora-flow--fine { stroke-width: 2.4; opacity: .5; stroke-dasharray: 180 84; }

.journey-aurora-crossing {
  fill: none;
  stroke: url(#journey-aurora-front-spectrum);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-dasharray: 210 520 70 380;
  opacity: .3;
  filter: none;
  vector-effect: non-scaling-stroke;
}

.journey-aurora-crossing--offset { stroke-dasharray: 80 880 190 620; }
.journey-aurora-crossing--fine { stroke-width: 1.2; stroke-dasharray: 320 680 50 340; opacity: .34; }

@media (max-width: 767px) {
  .journey-aurora--back { opacity: .42; }
  .journey-aurora--front { opacity: .58; }
  .journey-aurora-flow { stroke-width: 5; }
}

@media (prefers-reduced-motion: reduce) {
  .journey-aurora--front { display: none; }
  .journey-aurora--back { opacity: .28; }
}
</style>
