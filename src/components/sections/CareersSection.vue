<script setup lang="ts">
import { careersJobs, siteInfo } from '../../data/siteContent';
import SiteButton from '../ui/SiteButton.vue';
</script>

<template>
  <section id="careers" class="careers">
    <div class="container careers-grid">
      <div class="career-image" role="img" aria-label="A&A recycling yard careers" />
      <div><div class="eyebrow">Careers at A&A</div><h2>Build what gets rebuilt.</h2><p>We’re building a stronger recycling operation in Barrie and creating opportunities for people who want to work in an essential, hands-on industry.</p>
        <div class="jobgrid"><div v-for="job in careersJobs" :key="job.title" class="job"><strong>{{ job.title }}</strong><p>{{ job.description }}</p></div></div>
        <p><strong>Interested in joining A&A?</strong> Send us your resume for future opportunities.</p>
        <SiteButton :href="`mailto:${siteInfo.contact.email}?subject=A%26A%20Careers`">Explore Careers ↗</SiteButton>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/careers.css" />

