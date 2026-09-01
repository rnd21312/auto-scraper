<script setup lang="ts">
import { customerTypes } from '../../data/siteContent';
import SiteButton from '../ui/SiteButton.vue';
</script>

<template>
  <section id="customer-types">
    <div class="container">
      <div class="section-head"><div><div class="eyebrow">Customer types</div><h2>Built for every kind of supplier.</h2></div><p>Industrial operators, automotive businesses and members of the public all get a clear path through the same recycling ecosystem.</p></div>
      <div class="customer-panels">
        <article v-for="panel in customerTypes" :key="panel.idx" class="customer hoverable">
          <img :src="panel.image" :alt="panel.alt" width="1200" height="800" loading="lazy" />
          <div class="customer-content"><div class="eyebrow customer-index">{{ panel.idx }}</div><h3>{{ panel.title }}</h3><p>{{ panel.description }}</p><ul><li v-for="feature in panel.features" :key="feature">{{ feature }}</li></ul><SiteButton :href="panel.href">{{ panel.cta }}</SiteButton></div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/customer-types.css" />

