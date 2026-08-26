<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { animate, inView, stagger } from 'motion';
import SiteHeader from './components/SiteHeader.vue';
import HeroSection from './components/HeroSection.vue';
import JourneyAurora from './components/JourneyAurora.vue';
import MainSections from './components/MainSections.vue';
import ServiceAreas from './components/ServiceAreas.vue';
import SocialProof from './components/SocialProof.vue';
import SiteFooter from './components/SiteFooter.vue';
import StickyMobileBar from './components/StickyMobileBar.vue';
import QuoteModal from './components/QuoteModal.vue';

const quoteOpen = ref(false);
const selectedVehicle = ref<string>();
const journeyShell = ref<HTMLElement>();
let journeyViewCleanups: Array<() => void> = [];
let journeyMotionControls: Array<{ stop: () => void }> = [];

function openQuote(context?: string) {
  selectedVehicle.value = context;
  quoteOpen.value = true;
}

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  await nextTick();
  const sections = journeyShell.value?.querySelectorAll<HTMLElement>(':scope > section');
  sections?.forEach((section) => {
    const items = section.querySelectorAll<HTMLElement>('h2, article, form, [data-journey-reveal]');
    if (!items.length) return;
    const cleanup = inView(section, () => {
      const enterControl = animate(items, {
        opacity: [0.46, 1],
        y: [30, 0],
      }, {
        duration: 0.72,
        delay: stagger(0.045),
        ease: [0.16, 1, 0.3, 1],
      });
      journeyMotionControls.push(enterControl);
      return () => {
        const exitControl = animate(items, {
          opacity: 0.72,
          y: -12,
        }, { duration: 0.3, ease: 'easeOut' });
        journeyMotionControls.push(exitControl);
      };
    }, { margin: '-12% 0px -18% 0px' });
    journeyViewCleanups.push(cleanup);
  });
});

onUnmounted(() => {
  journeyViewCleanups.forEach((cleanup) => cleanup());
  journeyMotionControls.forEach((control) => control.stop());
  journeyViewCleanups = [];
  journeyMotionControls = [];
});
</script>

<template>
  <div class="min-h-screen bg-[#F7F8F4] text-[#151A1D] selection:bg-[#A7D52C] selection:text-[#0D2935]">
    <SiteHeader @open-quote="openQuote()" />
    <main>
      <HeroSection @open-quote="openQuote()" />
      <div ref="journeyShell" class="journey-shell relative isolate overflow-hidden">
        <JourneyAurora />
        <MainSections @open-quote="openQuote" />
        <ServiceAreas @open-quote="openQuote" />
        <SocialProof @open-quote="openQuote()" />
      </div>
    </main>
    <SiteFooter @open-quote="openQuote()" />
    <StickyMobileBar @open-quote="openQuote()" />
    <QuoteModal
      :open="quoteOpen"
      :initial-vehicle="selectedVehicle"
      @close="quoteOpen = false"
    />
  </div>
</template>
