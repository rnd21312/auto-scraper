<script setup lang="ts">
import { computed, ref } from 'vue';
import { gsap } from 'gsap';
import { materials, materialTabs, type MaterialCategory } from '../../data/siteContent';

const filter = ref<MaterialCategory>('all');
const grid = ref<HTMLElement>();
const filteredMaterials = computed(() => filter.value === 'all' ? materials : materials.filter(material => material.cat.includes(filter.value)));

function setFilter(value: MaterialCategory) {
  filter.value = value;
  if (!grid.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  requestAnimationFrame(() => gsap.fromTo(grid.value!.children, { scale: .94, opacity: 0 }, { scale: 1, opacity: 1, duration: .25, stagger: .025, ease: 'power2.out' }));
}
</script>

<template>
  <section id="what-we-buy">
    <div class="reveal-plate" aria-hidden="true" />
    <div class="container material-shell">
      <div class="section-head"><div><div class="eyebrow">Material explorer</div><h2>We buy more than cars.</h2></div><p>Filter common ferrous, non-ferrous, automotive and specialty recycling materials.</p></div>
      <div class="tabs" role="tablist" aria-label="Material categories">
        <button v-for="tab in materialTabs" :id="`tab-${tab.value}`" :key="tab.value" class="tab" :class="{ active: filter === tab.value }" type="button" role="tab" :aria-selected="filter === tab.value" :aria-controls="'materials-panel'" @click="setFilter(tab.value)">{{ tab.label }}</button>
      </div>
      <div id="materials-panel" ref="grid" class="material-grid" role="tabpanel" :aria-labelledby="`tab-${filter}`">
        <article v-for="material in filteredMaterials" :key="material.name" class="material hoverable"><span class="scan" aria-hidden="true" /><div class="status"><span class="dot" aria-hidden="true" />{{ material.status }}</div><div><h3>{{ material.name }}</h3><p>{{ material.group }}</p></div></article>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/material-explorer.css" />
