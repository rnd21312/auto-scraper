<script setup lang="ts">
import { nextTick, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let cleanup: (() => void) | undefined;

onMounted(async () => {
  await nextTick();
  gsap.registerPlugin(ScrollTrigger);
  const cleanupFunctions: Array<() => void> = [];
  const media = gsap.matchMedia();

  media.add('(pointer: fine)', () => {
    const cursor = document.getElementById('site-cursor');
    if (cursor) {
      gsap.set(cursor, { autoAlpha: 1 });
      const xTo = gsap.quickTo(cursor, 'x', { duration: .16, ease: 'power3.out' });
      const yTo = gsap.quickTo(cursor, 'y', { duration: .16, ease: 'power3.out' });
      const onMove = (event: PointerEvent) => { xTo(event.clientX); yTo(event.clientY); };
      const onOver = (event: PointerEvent) => {
        if ((event.target as HTMLElement).closest('a,button,.hoverable,.tab')) cursor.classList.add('big');
      };
      const onOut = (event: PointerEvent) => {
        if ((event.target as HTMLElement).closest('a,button,.hoverable,.tab')) cursor.classList.remove('big');
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerover', onOver); document.addEventListener('pointerout', onOut);
      cleanupFunctions.push(() => { window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerover', onOver); document.removeEventListener('pointerout', onOut); });
    }
  });

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const entry = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const heroItems = document.querySelectorAll('.hero-copy > *');
    const quoteShell = document.querySelector('.quote-shell');
    if (heroItems.length) entry.from(heroItems, { y: 35, autoAlpha: 0, duration: .9, stagger: .12 });
    if (quoteShell) entry.from(quoteShell, { y: 24, scale: .98, autoAlpha: 0, duration: .8 }, heroItems.length ? '-=.65' : 0);
    gsap.utils.toArray<HTMLElement>('.reveal-plate').forEach(plate => gsap.to(plate, { scaleX: 0, duration: 1.1, ease: 'power4.inOut', scrollTrigger: { trigger: plate.parentElement, start: 'top 80%' } }));
    gsap.utils.toArray<HTMLElement>('.material,.job,.blog-card,.contact-methods > *').forEach(element => gsap.from(element, { y: 26, autoAlpha: 0, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 90%' } }));
    const circularSection = document.querySelector('.circular-materials');
    if (circularSection) {
      gsap.from('.circular-copy > *', { x: -34, autoAlpha: 0, duration: .75, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: circularSection, start: 'top 75%' } });
      gsap.from('.loop-stage', { scale: .82, rotation: -12, autoAlpha: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: circularSection, start: 'top 75%' } });
    }
  });

  requestAnimationFrame(() => ScrollTrigger.refresh());

  cleanup = () => { cleanupFunctions.forEach(fn => fn()); media.revert(); ScrollTrigger.getAll().forEach(trigger => trigger.kill()); };
});

onUnmounted(() => cleanup?.());
</script>

<template><span class="motion-controller" aria-hidden="true" /></template>
