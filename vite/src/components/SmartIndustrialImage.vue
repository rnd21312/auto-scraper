<script setup lang="ts">
import { ref, watch } from 'vue';

const props = withDefaults(defineProps<{ src: string; alt: string; variant?: number }>(), { variant: 0 });
const failed = ref(false);
watch(() => props.src, () => { failed.value = false; });

/** When a remote image fails, fall back to a real yard photo rather than generated artwork. */
const FALLBACK = '/images/hero-tow-truck.webp';
</script>

<template>
  <div class="smart-industrial-image" :class="`variant-${variant % 4}`">
    <img :src="failed ? FALLBACK : src" :alt="alt" loading="lazy" @error="failed = true" />
  </div>
</template>

<style scoped>
.smart-industrial-image {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #202728;
}

.smart-industrial-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(.68) contrast(1.06);
}

.variant-1 img { object-position: 58% center; }
.variant-2 img { object-position: 42% center; }
.variant-3 img { object-position: center 40%; }
</style>
