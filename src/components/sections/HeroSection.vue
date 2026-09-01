<script setup lang="ts">
import { heroContent } from '../../data/siteContent';
import HeroQuoteForm from '../forms/HeroQuoteForm.vue';
import SiteButton from '../ui/SiteButton.vue';
import DotGridBackground from '../visuals/DotGridBackground.vue';
</script>

<template>
  <section id="hero" class="hero">
    <DotGridBackground />
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="eyebrow">{{ heroContent.eyebrow }}</div>
        <h1><span v-for="line in heroContent.titleLines" :key="line">{{ line }}<br /></span></h1>
        <p>{{ heroContent.description }}</p>
        <div class="hero-actions">
          <SiteButton v-for="action in heroContent.actions" :key="action.label" :href="action.href" :variant="action.variant">{{ action.label }}</SiteButton>
        </div>
      </div>
      <HeroQuoteForm />
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/hero.css" />
