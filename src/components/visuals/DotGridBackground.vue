<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

interface Dot {
  baseX: number;
  baseY: number;
  inclination: number;
  ascension: number;
  phase: number;
  speed: number;
}

const canvas = ref<HTMLCanvasElement>();
let dispose: (() => void) | undefined;

function smoothstep(value: number) {
  const clamped = Math.max(0, Math.min(1, value));
  return clamped * clamped * (3 - 2 * clamped);
}

onMounted(() => {
  const element = canvas.value;
  const context = element?.getContext('2d');
  if (!element || !context) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const spacing = 30;
  const dotSize = 2.4;
  const impactRadius = 130;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pointer = { x: -9999, y: -9999 };
  let width = 0;
  let height = 0;
  let dots: Dot[] = [];
  let hovering = false;
  let leaveTime = 0;
  let previousTime = 0;
  let angle = 0;
  let frame = 0;

  const buildDots = () => {
    dots = [];
    const columns = Math.ceil(width / spacing) + 2;
    const rows = Math.ceil(height / spacing) + 2;
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        dots.push({
          baseX: column * spacing,
          baseY: row * spacing,
          inclination: Math.random() * Math.PI,
          ascension: Math.random() * Math.PI * 2,
          phase: Math.random() * Math.PI * 2,
          speed: .7 + Math.random() * .6,
        });
      }
    }
  };

  const resize = () => {
    const bounds = element.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    element.width = width * dpr;
    element.height = height * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildDots();
  };

  const setPointer = (event: PointerEvent) => {
    const bounds = element.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
  };
  const enter = (event: PointerEvent) => { setPointer(event); hovering = true; };
  const leave = () => { pointer.x = -9999; pointer.y = -9999; hovering = false; leaveTime = performance.now(); };

  const draw = (timestamp = 0) => {
    const delta = Math.min((timestamp - (previousTime || timestamp)) / 1000, .05);
    previousTime = timestamp;
    angle += reduceMotion ? 0 : 1.25 * delta;
    context.clearRect(0, 0, width, height);
    const timeSinceLeave = hovering ? 0 : Math.max(0, timestamp - leaveTime) / 1000;
    const decay = hovering ? 1 : smoothstep(Math.max(0, 1 - timeSinceLeave * 1.5));

    dots.forEach((dot) => {
      const dx = dot.baseX - pointer.x;
      const dy = dot.baseY - pointer.y;
      const distance = Math.hypot(dx, dy);
      const influence = finePointer && distance < impactRadius && distance > 0
        ? smoothstep(1 - distance / impactRadius) * decay
        : 0;
      const orbitRadius = influence * spacing * .72;
      const theta = angle * dot.speed + dot.phase;
      const localX = Math.cos(theta);
      const localY = Math.sin(theta) * Math.cos(dot.inclination);
      const depth = Math.sin(theta) * Math.sin(dot.inclination);
      const orbitX = (localX * Math.cos(dot.ascension) - localY * Math.sin(dot.ascension)) * orbitRadius;
      const orbitY = (localX * Math.sin(dot.ascension) + localY * Math.cos(dot.ascension)) * orbitRadius;
      const depthScale = .78 + .22 * ((depth + 1) * .5);
      const scale = (1 + 1.05 * influence) * depthScale;
      const alpha = (.18 + .65 * influence) * depthScale;

      context.beginPath();
      context.arc(dot.baseX + orbitX, dot.baseY + orbitY, dotSize * .5 * scale, 0, Math.PI * 2);
      context.fillStyle = `rgba(182, 203, 189, ${alpha})`;
      context.fill();
    });
    if (!reduceMotion) frame = requestAnimationFrame(draw);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(element);
  if (finePointer) {
    element.addEventListener('pointermove', setPointer, { passive: true });
    element.addEventListener('pointerenter', enter, { passive: true });
    element.addEventListener('pointerleave', leave, { passive: true });
  }
  resize();
  draw();

  dispose = () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    element.removeEventListener('pointermove', setPointer);
    element.removeEventListener('pointerenter', enter);
    element.removeEventListener('pointerleave', leave);
  };
});

onUnmounted(() => dispose?.());
</script>

<template><canvas ref="canvas" class="dot-grid-background" aria-hidden="true" /></template>
