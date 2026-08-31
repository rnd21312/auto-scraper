<script setup lang="ts">
import { ref } from 'vue';
import { ArrowRight, Car, Check, CheckCircle2, ChevronDown, DollarSign, Flame, MapPin, Scale, TrendingUp, Truck } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig';

const emit = defineEmits<{ 'open-quote': [context?: string] }>();
const activeRecyclingStep = ref(0);
const processSteps = [
  { number:'01', title:'Drive In & Weigh', timing:'Loaded Scale Weight', description:'Enter the Barrie yard during business hours and follow staff direction to the scale. Your loaded weight is recorded before unloading.', icon:Scale },
  { number:'02', title:'Unload & Reweigh', timing:'Net Material Weight', description:'Materials are unloaded safely, sorted by grade where required, and the vehicle returns to the scale for an empty weight.', icon:Truck },
  { number:'03', title:'Complete the Transaction', timing:'Clear Yard Settlement', description:'Net quantity and material grade are confirmed, current market-based value is applied, and the transaction is completed.', icon:DollarSign },
];
const valueIcons = [Scale, Flame, Car, CheckCircle2, TrendingUp, MapPin];

</script>

<template>
  <section id="how-it-works" class="border-y border-[#0D2935]/10 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl"><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">From Loaded Weight to Final Transaction</h2></div>
      <div class="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        <article v-for="(step,index) in processSteps" :key="step.number" class="relative overflow-hidden rounded-[20px] border border-[#0D2935]/[.07] bg-[#F7F8F4] p-4 sm:rounded-[24px] sm:p-6" :class="index === processSteps.length - 1 && processSteps.length % 2 === 1 && 'col-span-2 lg:col-span-1'">
          <span class="absolute right-3 top-1 text-4xl font-black text-[#0D2935]/[.05] sm:right-4 sm:top-2 sm:text-6xl">{{ step.number }}</span><component :is="step.icon" class="h-7 w-7 text-[#78837D] sm:h-8 sm:w-8" /><span class="mt-4 block text-xs text-[#78837D] sm:mt-5">{{ step.timing }}</span><h3 class="mt-2 text-base font-extrabold leading-tight text-[#0D2935] sm:text-xl">{{ step.title }}</h3><p class="mt-2 text-[13px] leading-5 text-[#687277] sm:mt-3 sm:text-sm sm:leading-6">{{ step.description }}</p><div class="mt-4 flex items-center text-[11px] font-bold sm:mt-5 sm:text-xs"><Check class="mr-1.5 h-4 w-4 shrink-0 text-[#78837D]" />Transparent weighing</div>
        </article>
      </div>
      <div class="mt-7 rounded-2xl border border-[#315E3D]/20 bg-[#f1f3f2] p-5 text-sm text-[#334047]"><strong class="text-[#0D2935]">Before you arrive:</strong> Separate materials when practical, secure the load, and bring valid identification. Call ahead for vehicles, converters, batteries, bins or large commercial loads.</div>
    </div>
  </section>

  <section id="value-factors" class="border-y border-[#0D2935]/10 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">What Determines Scrap-Metal Value?</h2><p class="mt-4 text-[#687277]">Value is based on verified weight, material grade, preparation, contamination and current commodity markets.</p></div>
      <div class="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <article v-for="(factor,index) in siteConfig.valueFactors" :key="factor.title" class="value-card rounded-[20px] border border-[#202728]/[.08] p-4 sm:p-5">
          <div class="flex items-start justify-between gap-2">
            <component :is="valueIcons[index]" class="h-6 w-6 shrink-0 text-[#78837D]" />
            <span class="text-right text-[11px] leading-4 text-[#687277]">{{ factor.impact }}</span>
          </div>
          <h3 class="mt-3 text-base font-extrabold leading-tight text-[#202728] sm:mt-4 sm:text-lg">{{ factor.title }}</h3>
          <p class="mt-2 text-[13px] leading-5 text-[#687277] sm:text-sm sm:leading-6">{{ factor.description }}</p>
        </article>
      </div>
    </div>
  </section>

  <section id="recycling" class="relative overflow-hidden py-16 text-[#0D2935] sm:py-20">
    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><h2 class="mt-3 text-3xl font-black tracking-[-.035em] sm:text-4xl">From Local Scrap to Larger Recycling Networks</h2><p class="mt-4 text-[#51636B]">Material is received, weighed, sorted, processed, aggregated and prepared for the next stage of recycling.</p></div>
      <div class="mt-9 border-t border-[#202728]/[.1]">
        <article
          v-for="(step,index) in siteConfig.recyclingSteps"
          :key="step.step"
          class="recycling-row overflow-hidden border-b border-[#202728]/[.1] last:border-b-0"
        >
          <button
            class="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left sm:px-5"
            :aria-expanded="activeRecyclingStep === index"
            :aria-controls="`recycling-drawer-${step.step}`"
            @click="activeRecyclingStep = activeRecyclingStep === index ? -1 : index"
          >
            <span class="text-xs font-black text-[#78837D]">0{{ step.step }}</span>
            <span class="min-w-0 flex-1 text-sm font-extrabold text-[#202728] sm:text-base">{{ step.title }}</span>
            <span class="hidden text-[11px] text-[#687277] sm:block">{{ step.badge }}</span>
            <ChevronDown class="h-5 w-5 shrink-0 text-[#78837D] transition-transform" :class="activeRecyclingStep === index && 'rotate-180'" />
          </button>
          <div :id="`recycling-drawer-${step.step}`" class="drawer-panel" :class="activeRecyclingStep === index && 'is-open'">
            <div class="min-h-0 overflow-hidden">
              <p class="px-4 pb-4 text-sm leading-6 text-[#51636B] sm:px-5 sm:pb-5">{{ step.desc }}</p>
            </div>
          </div>
        </article>
      </div>
      <button class="mt-8 flex h-12 items-center rounded-xl bg-[#315E3D] px-5 text-sm font-black text-[#0D2935]" @click="emit('open-quote')">PLAN MY SCRAP SERVICE<ArrowRight class="ml-2 h-4 w-4" /></button>
    </div>
  </section>

  <section id="before-after" class="border-b border-[#0D2935]/10 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-3xl text-center"><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">Know What to Bring Before You Visit</h2></div>
      <div class="mt-9 grid gap-5 lg:grid-cols-2"><article class="rounded-[24px] border border-red-900/10 bg-[#FAF7F4] p-6"><h3 class="mt-3 text-xl font-extrabold">These items are outside A&amp;A’s buying program</h3><ul class="mt-5 space-y-3 text-sm text-[#687277]"><li v-for="item in ['Spare parts','Used auto parts','Tires','Used tires']" :key="item" class="flex"><span class="mr-2 mt-1 h-2 w-2 shrink-0 rounded-full bg-red-600" />{{ item }}</li></ul></article>
        <article class="rounded-[24px] border border-[#315E3D]/20 bg-[#f1f3f2] p-6"><h3 class="mt-3 text-xl font-extrabold">Common material streams we purchase</h3><ul class="mt-5 space-y-3 text-sm text-[#334047]"><li v-for="item in ['Steel, cast iron and structural metal','Copper, wire, aluminum, brass and stainless','Motors, compressors, radiators and batteries','Qualifying catalytic converters and end-of-life vehicles']" :key="item" class="flex"><CheckCircle2 class="mr-2 h-4 w-4 shrink-0 text-[#78837D]" />{{ item }}</li></ul><button class="mt-6 flex h-11 items-center rounded-xl bg-[#0D2935] px-5 text-sm font-black text-white" @click="emit('open-quote')">ASK BEFORE YOU VISIT<ArrowRight class="ml-2 h-4 w-4 text-[#A9B4AD]" /></button></article></div>
    </div>
  </section>
</template>

<style scoped>
.drawer-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .38s cubic-bezier(.16, 1, .3, 1);
}

.drawer-panel.is-open { grid-template-rows: 1fr; }

@media (prefers-reduced-motion: reduce) {
  .drawer-panel { transition: none; }
}
</style>
