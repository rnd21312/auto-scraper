<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const route = useRoute();
const progressBar = ref<HTMLElement>();
const progressPath = ref<SVGPathElement>();
const cursor = ref<HTMLElement>();
let context: gsap.Context | undefined;
let splitInstances: Array<{ revert: () => void }> = [];
let removeInteractions: Array<() => void> = [];
let stopRouteWatch: (() => void) | undefined;
let setupToken = 0;

function cleanMotion() {
  context?.revert();
  context = undefined;
  splitInstances.forEach(instance => instance.revert());
  splitInstances = [];
  removeInteractions.forEach(remove => remove());
  removeInteractions = [];
}

function bindMagneticElements(root: HTMLElement) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const elements = root.querySelectorAll<HTMLElement>('.button, button[class*="rounded"], a[class*="rounded"]');
  elements.forEach((element) => {
    const moveX = gsap.quickTo(element, 'x', { duration: .45, ease: 'power3.out' });
    const moveY = gsap.quickTo(element, 'y', { duration: .45, ease: 'power3.out' });
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      moveX((event.clientX - rect.left - rect.width / 2) * .12);
      moveY((event.clientY - rect.top - rect.height / 2) * .16);
    };
    const onLeave = () => { moveX(0); moveY(0); };
    const onDown = () => gsap.to(element, { scale: .965, duration: .12, overwrite: true });
    const onUp = () => gsap.to(element, { scale: 1, duration: .35, ease: 'back.out(3)', overwrite: true });
    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerleave', onLeave);
    element.addEventListener('pointerdown', onDown);
    element.addEventListener('pointerup', onUp);
    removeInteractions.push(() => {
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', onLeave);
      element.removeEventListener('pointerdown', onDown);
      element.removeEventListener('pointerup', onUp);
    });
  });
}

function bindTiltCards(root: HTMLElement) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  root.querySelectorAll<HTMLElement>('article').forEach((card) => {
    const onMove = (event: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      gsap.to(card, { rotateY: x * 3.5, rotateX: y * -3.5, transformPerspective: 900, transformOrigin: 'center', duration: .45, ease: 'power3.out', overwrite: true });
      card.style.setProperty('--motion-x', `${(x + .5) * 100}%`);
      card.style.setProperty('--motion-y', `${(y + .5) * 100}%`);
    };
    const onLeave = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: .7, ease: 'elastic.out(1, .55)', overwrite: true });
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);
    removeInteractions.push(() => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    });
  });
}

async function buildMotion() {
  const token = ++setupToken;
  cleanMotion();
  await nextTick();
  await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
  if (token !== setupToken) return;

  const root = document.querySelector<HTMLElement>('main');
  if (!root) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    gsap.set(root, { clearProps: 'all' });
    return;
  }

  context = gsap.context(() => {
    gsap.fromTo(root, { autoAlpha: .72 }, { autoAlpha: 1, duration: .55, ease: 'power2.out' });

    const hero = root.querySelector<HTMLElement>('.hero');
    if (hero) {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from(hero.querySelectorAll('.eyebrow'), { x: -28, autoAlpha: 0, duration: .55 })
        .from(hero.querySelectorAll('.hero-title i'), { yPercent: 120, rotate: 2.5, duration: 1, stagger: .13 }, '-=.25')
        .from(hero.querySelectorAll('.hero-copy > p, .hero-points span, .hero-actions > *, .rating-row'), { y: 28, autoAlpha: 0, duration: .7, stagger: .065 }, '-=.55')
        .from(hero.querySelectorAll('.quote-card'), { x: 70, rotateY: -4, scale: .94, autoAlpha: 0, duration: .95 }, '-=.82');
      gsap.to(hero.querySelector('.hero-photo'), { yPercent: 8, scale: 1.07, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .9 } });
      gsap.to(hero.querySelector('.quote-card'), { y: -22, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .75 } });
    }

    root.querySelectorAll<HTMLElement>('h1:not(.hero-title), h2').forEach((heading) => {
      if (!heading.textContent?.trim() || heading.closest('[role="dialog"]')) return;
      const split = SplitText.create(heading, { type: 'lines,words', mask: 'lines', linesClass: 'motion-line', wordsClass: 'motion-word' });
      splitInstances.push(split);
      gsap.from(split.words, {
        yPercent: 115,
        rotate: 1.5,
        autoAlpha: 0,
        duration: .82,
        stagger: .022,
        ease: 'power3.out',
        scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
      });
    });

    root.querySelectorAll<HTMLElement>('section').forEach((section, sectionIndex) => {
      const label = section.querySelector<HTMLElement>('.eyebrow, .kicker, section > div > span, [class*="uppercase"]');
      if (label && !label.closest('.hero')) {
        gsap.from(label, { x: sectionIndex % 2 ? 24 : -24, autoAlpha: 0, duration: .55, ease: 'power2.out', scrollTrigger: { trigger: label, start: 'top 91%', once: true } });
      }
      const cards = section.querySelectorAll<HTMLElement>('article, form, .trust-grid > div, [data-journey-reveal]');
      if (cards.length) {
        gsap.from(cards, {
          y: 42,
          rotateX: 4,
          autoAlpha: 0,
          duration: .78,
          stagger: .07,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 82%', once: true },
        });
      }
    });

    root.querySelectorAll<HTMLImageElement>('section img').forEach((image) => {
      gsap.fromTo(image, { scale: 1.055 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: 1.1 } });
    });

    root.querySelectorAll<SVGPathElement>('.feature-icon path, .motion-svg path').forEach((path) => {
      const length = path.getTotalLength?.() ?? 0;
      if (!length) return;
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut', scrollTrigger: { trigger: path.closest('svg') ?? path, start: 'top 90%', once: true } });
    });

    if (progressPath.value) {
      const length = progressPath.value.getTotalLength();
      gsap.set(progressPath.value, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(progressPath.value, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .25 } });
    }
    if (progressBar.value) {
      gsap.fromTo(progressBar.value, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .2 } });
    }
  });

  bindMagneticElements(root);
  bindTiltCards(root);
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

onMounted(() => {
  const cursorElement = cursor.value;
  if (cursorElement && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const xTo = gsap.quickTo(cursorElement, 'x', { duration: .42, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorElement, 'y', { duration: .42, ease: 'power3.out' });
    const onPointer = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      cursorElement.classList.toggle('is-interactive', Boolean((event.target as Element | null)?.closest('button, a, [role="button"], input, select')));
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    removeInteractions.push(() => window.removeEventListener('pointermove', onPointer));
  }
  stopRouteWatch = watch(() => route.fullPath, buildMotion, { immediate: true });
});

onUnmounted(() => {
  stopRouteWatch?.();
  cleanMotion();
});
</script>

<template>
  <div class="motion-scroll-rail" aria-hidden="true"><span ref="progressBar" /></div>
  <svg class="motion-route-mark motion-svg" viewBox="0 0 54 120" fill="none" aria-hidden="true">
    <path ref="progressPath" d="M41 2C12 19 10 37 36 52C57 64 45 86 22 91C8 94 4 104 10 118" />
  </svg>
  <div ref="cursor" class="motion-cursor" aria-hidden="true"><span /></div>
</template>

