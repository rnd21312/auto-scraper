<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutSection } from '../../data/siteContent';
import SiteButton from '../ui/SiteButton.vue';

const section = ref<HTMLElement>();
const statElements = ref<HTMLElement[]>([]);
let media: ReturnType<typeof gsap.matchMedia> | undefined;

onMounted(() => {
  if (!section.value) return;
  gsap.registerPlugin(ScrollTrigger);
  media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    statElements.value.forEach((element, index) => {
      const stat = aboutSection.stats[index];
      const counter = { value: 0 };
      gsap.to(counter, { value: stat.target, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: section.value, start: 'top 80%', once: true }, onUpdate: () => {
        element.textContent = `${Math.round(counter.value)}${stat.suffix}${stat.unit ? ` ${stat.unit}` : ''}`;
      }});
    });
  }, section.value);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    statElements.value.forEach((element, index) => {
      const stat = aboutSection.stats[index];
      element.textContent = `${stat.target}${stat.suffix}${stat.unit ? ` ${stat.unit}` : ''}`;
    });
  }
});

onUnmounted(() => media?.revert());
</script>

<template>
  <section id="about" ref="section">
    <div class="container about-grid">
      <div>
        <div class="about-photo"><img :src="aboutSection.image" :alt="aboutSection.imageAlt" width="1200" height="800" />
          <div class="about-badge"><span class="about-badge-value">{{ aboutSection.badge.value }}</span><div class="about-badge-copy"><strong>{{ aboutSection.badge.title }}</strong><p>{{ aboutSection.badge.description }}</p></div></div>
        </div>
        <div class="about-stats">
          <article v-for="(stat,index) in aboutSection.stats" :key="stat.label" class="about-stat">
            <span :ref="element => element && (statElements[index] = element as HTMLElement)" class="about-stat-value">0{{ stat.suffix }}{{ stat.unit ? ` ${stat.unit}` : '' }}</span>
            <span class="about-stat-label">{{ stat.label }}</span>
          </article>
        </div>
      </div>
      <div class="about-copy">
        <div class="eyebrow">{{ aboutSection.eyebrow }}</div>
        <h2><span v-for="line in aboutSection.headingLines" :key="line">{{ line }}</span></h2>
        <p v-for="paragraph in aboutSection.paragraphs" :key="paragraph">{{ paragraph }}</p>
        <div class="actions"><SiteButton v-for="action in aboutSection.actions" :key="action.label" :href="action.href" :variant="action.variant">{{ action.label }}</SiteButton></div>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/about.css" />
