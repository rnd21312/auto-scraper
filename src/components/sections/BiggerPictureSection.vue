<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { recyclingNetworkSection } from '../../data/siteContent';
import SiteButton from '../ui/SiteButton.vue';

const roadmap = ref<HTMLElement>();
const progress = ref<HTMLElement>();
const steps = ref<HTMLElement[]>([]);
let media: ReturnType<typeof gsap.matchMedia> | undefined;

onMounted(() => {
  if (!roadmap.value || !progress.value) return;
  gsap.registerPlugin(ScrollTrigger);
  media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    if (!roadmap.value || !progress.value) return;
    gsap.fromTo(progress.value, { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: roadmap.value,
        start: 'top 75%',
        end: 'bottom 60%',
        scrub: .4,
        onUpdate: self => {
          steps.value.forEach((step, index) => {
            const stepPoint = (index + 1) / steps.value.length;
            step.classList.toggle('is-lit', self.progress >= stepPoint - .08);
          });
        },
      },
    });
  }, roadmap.value);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.set(progress.value, { scaleY: 1 });
    steps.value.forEach(step => step.classList.add('is-lit'));
  }
});

onUnmounted(() => media?.revert());
</script>

<template>
  <section id="recycling" class="bigger-picture">
    <div class="container road">
      <div class="roadintro">
        <div class="eyebrow">{{ recyclingNetworkSection.eyebrow }}</div>
        <h2>{{ recyclingNetworkSection.heading }}</h2>
        <p>{{ recyclingNetworkSection.description }}</p>
        <SiteButton href="/#hero" variant="green">{{ recyclingNetworkSection.cta }}</SiteButton>
      </div>
      <div ref="roadmap" class="roadmap">
        <span ref="progress" class="roadmap-progress" aria-hidden="true" />
        <article v-for="(step,index) in recyclingNetworkSection.steps" :key="step.step" :ref="element => element && (steps[index] = element as HTMLElement)" class="road-step">
          <span class="road-kicker">{{ String(step.step).padStart(2, '0') }} / {{ step.badge.toUpperCase() }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/bigger-picture.css" />
