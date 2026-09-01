<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { introServices } from '../../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const section = ref<HTMLElement>();
let media: ReturnType<typeof gsap.matchMedia> | undefined;

onMounted(async () => {
  await nextTick();
  const root = section.value;
  const grid = root?.querySelector<HTMLElement>('.services-grid');
  if (!root || !grid) return;

  media = gsap.matchMedia();
  media.add(
    {
      animate: '(prefers-reduced-motion: no-preference)',
      finePointer: '(pointer: fine)',
    },
    (context) => {
      const cards = gsap.utils.toArray<HTMLElement>('.service', grid);
      const shines = gsap.utils.toArray<HTMLElement>('.service-shine', grid);
      const cleanupFunctions: Array<() => void> = [];

      if (context.conditions?.animate) {
        gsap.timeline({
          scrollTrigger: { trigger: grid, start: 'top 82%', once: true },
        })
          .fromTo(
            cards,
            { autoAlpha: 0, y: 52, scale: .92, rotation: -2.5 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotation: 0,
              duration: .85,
              ease: 'power3.out',
              stagger: .12,
            },
          )
          .fromTo(
            shines,
            { xPercent: -140 },
            { xPercent: 140, duration: .7, ease: 'power2.inOut', stagger: .12 },
            '<0.15',
          );
      }

      if (context.conditions?.finePointer) {
        cards.forEach((card) => {
          const index = card.querySelector<HTMLElement>('.idx');
          const link = card.querySelector<HTMLElement>('a');
          const onEnter = () => {
            if (index) gsap.to(index, { y: -4, duration: .35, ease: 'power2.out', overwrite: 'auto' });
            if (link) gsap.to(link, { x: 5, duration: .35, ease: 'power2.out', overwrite: 'auto' });
          };
          const onLeave = () => {
            if (index) gsap.to(index, { y: 0, duration: .4, ease: 'power2.out', overwrite: 'auto' });
            if (link) gsap.to(link, { x: 0, duration: .4, ease: 'power2.out', overwrite: 'auto' });
          };

          card.addEventListener('mouseenter', onEnter);
          card.addEventListener('mouseleave', onLeave);
          cleanupFunctions.push(() => {
            card.removeEventListener('mouseenter', onEnter);
            card.removeEventListener('mouseleave', onLeave);
          });
        });
      }

      return () => {
        cleanupFunctions.forEach((cleanup) => cleanup());
        gsap.killTweensOf(cards);
        cards.forEach((card) => gsap.killTweensOf(card.querySelectorAll('.idx, a')));
      };
    },
    root,
  );

  requestAnimationFrame(() => ScrollTrigger.refresh());
});

onUnmounted(() => media?.revert());
</script>

<template>
  <section id="start-here" ref="section" class="start-here">
    <div class="reveal-plate" aria-hidden="true" />
    <div class="container">
      <div class="section-head">
        <div>
          <div class="eyebrow">Start here</div>
          <h2>What are you recycling today?</h2>
        </div>
        <p>Four direct routes into A&amp;A: scrap metal, vehicles for recycling, commercial material streams and container or pickup service.</p>
      </div>

      <div class="services-grid">
        <div
          v-for="(item, index) in introServices"
          :key="item.title"
          class="intro-flame"
          :class="index % 2 === 0 ? 'flame-orange' : 'flame-blue'"
        >
          <article class="service hoverable" :class="item.variant">
            <span class="service-shine" aria-hidden="true" />
            <span class="idx">{{ item.idx }}</span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
            <a :href="item.href">{{ item.cta }}</a>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/start-here.css" />
