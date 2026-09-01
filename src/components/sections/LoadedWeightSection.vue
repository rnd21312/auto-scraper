<script setup lang="ts">
import { Check, DollarSign, Scale, Truck } from '@lucide/vue';
import { loadedWeightProcess } from '../../data/siteContent';

const icons = { scale: Scale, truck: Truck, dollar: DollarSign };
</script>

<template>
  <section id="loaded-weight">
    <div class="container">
      <div class="section-head"><div><div class="eyebrow">{{ loadedWeightProcess.eyebrow }}</div><h2>{{ loadedWeightProcess.heading }}</h2></div></div>
      <div class="process-grid">
        <article v-for="step in loadedWeightProcess.steps" :key="step.number" class="process-card">
          <span class="big-num">{{ step.number }}</span><component :is="icons[step.icon]" :size="28" aria-hidden="true" /><span class="process-timing">{{ step.timing }}</span><h3>{{ step.title }}</h3><p>{{ step.description }}</p><div class="process-note"><Check :size="16" aria-hidden="true" /> {{ loadedWeightProcess.noteBadge }}</div>
        </article>
      </div>
      <p class="process-callout"><strong>Before you arrive:</strong> {{ loadedWeightProcess.note.replace(/^Before you arrive: /i, '') }}</p>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/loaded-weight.css" />

