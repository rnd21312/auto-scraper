<script setup lang="ts">
import { ref } from 'vue';
import { ArrowRight, Award, Car, Check, CheckCircle2, Clock3, DollarSign, Factory, Flame, MapPin, Scale, Sparkles, TrendingUp, Truck, Wrench, Zap } from '@lucide/vue';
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
      <div class="max-w-2xl"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Transparent Scale Process</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">From Loaded Weight to Final Transaction</h2></div>
      <div class="mt-10 grid gap-5 lg:grid-cols-3">
        <article v-for="step in processSteps" :key="step.number" class="relative overflow-hidden rounded-[24px] border border-[#0D2935]/[.07] bg-[#F7F8F4] p-6">
          <span class="absolute right-4 top-2 text-6xl font-black text-[#0D2935]/[.05]">{{ step.number }}</span><component :is="step.icon" class="h-8 w-8 text-[#759D16]" /><span class="mt-5 block text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">{{ step.timing }}</span><h3 class="mt-2 text-xl font-extrabold text-[#0D2935]">{{ step.title }}</h3><p class="mt-3 text-sm leading-6 text-[#687277]">{{ step.description }}</p><div class="mt-5 flex items-center text-xs font-bold"><Check class="mr-1.5 h-4 w-4 text-[#759D16]" />Transparent weighing</div>
        </article>
      </div>
      <div class="mt-7 rounded-2xl border border-[#A7D52C]/30 bg-[#F3F8E6] p-5 text-sm text-[#334047]"><strong class="text-[#0D2935]">Before you arrive:</strong> Separate materials when practical, secure the load, and bring valid identification. Call ahead for vehicles, converters, batteries, bins or large commercial loads.</div>
    </div>
  </section>

  <section id="value-factors" class="border-y border-[#0D2935]/10 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Pricing Transparency</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">What Determines Scrap-Metal Value?</h2><p class="mt-4 text-[#687277]">Value is based on verified weight, material grade, preparation, contamination and current commodity markets.</p></div>
      <div class="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3"><article v-for="(factor,index) in siteConfig.valueFactors" :key="factor.title" class="rounded-[20px] border border-[#0D2935]/[.07] bg-[#F7F8F4] p-5"><div class="flex items-center justify-between"><component :is="valueIcons[index]" class="h-6 w-6 text-[#759D16]" /><span class="text-[9px] font-black uppercase text-[#687277]">{{ factor.impact }}</span></div><h3 class="mt-4 text-lg font-extrabold">{{ factor.title }}</h3><p class="mt-2 text-sm leading-6 text-[#687277]">{{ factor.description }}</p></article></div>
    </div>
  </section>

  <section id="recycling" class="relative overflow-hidden py-16 text-[#0D2935] sm:py-20">
    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Professional Recycling Flow</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] sm:text-4xl">From Local Scrap to Larger Recycling Networks</h2><p class="mt-4 text-[#51636B]">Material is received, weighed, sorted, processed, aggregated and prepared for the next stage of recycling.</p></div>
      <div class="mt-9 grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><div class="space-y-2"><button v-for="(step,index) in siteConfig.recyclingSteps" :key="step.step" class="flex w-full items-center rounded-2xl border p-3.5 text-left transition-colors" :class="activeRecyclingStep === index ? 'border-[#0D2935] bg-[#0D2935] text-white' : 'border-[#0D2935]/10 bg-[#E7F0EC] hover:border-[#759D16]'" @click="activeRecyclingStep=index"><span class="mr-3 text-xs font-black text-[#A7D52C]">0{{ step.step }}</span><span class="text-sm font-bold">{{ step.title }}</span></button></div>
        <article class="rounded-[26px] border border-[#0D2935]/10 bg-[#E7F0EC] p-6 sm:p-8"><Factory class="h-7 w-7 text-[#759D16]" /><span class="mt-6 block text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">Stage {{ siteConfig.recyclingSteps[activeRecyclingStep].step }} Protocol</span><h3 class="mt-2 text-2xl font-extrabold">{{ siteConfig.recyclingSteps[activeRecyclingStep].title }}</h3><p class="mt-4 leading-7 text-[#51636B]">{{ siteConfig.recyclingSteps[activeRecyclingStep].desc }}</p><div class="mt-6 text-xs font-bold text-[#759D16]">{{ siteConfig.recyclingSteps[activeRecyclingStep].badge }}</div></article></div>
      <button class="mt-8 flex h-12 items-center rounded-xl bg-[#A7D52C] px-5 text-sm font-black text-[#0D2935]" @click="emit('open-quote')">PLAN MY SCRAP SERVICE<ArrowRight class="ml-2 h-4 w-4" /></button>
    </div>
  </section>

  <section id="before-after" class="border-b border-[#0D2935]/10 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-3xl text-center"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Accepted Material Guidance</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">Know What to Bring Before You Visit</h2></div>
      <div class="mt-9 grid gap-5 lg:grid-cols-2"><article class="rounded-[24px] border border-red-900/10 bg-[#FAF7F4] p-6"><span class="text-[10px] font-black uppercase tracking-[.16em] text-red-700">Not Purchased</span><h3 class="mt-3 text-xl font-extrabold">These items are outside A&amp;A’s buying program</h3><ul class="mt-5 space-y-3 text-sm text-[#687277]"><li v-for="item in ['Spare parts','Used auto parts','Tires','Used tires']" :key="item" class="flex"><span class="mr-2 mt-1 h-2 w-2 shrink-0 rounded-full bg-red-600" />{{ item }}</li></ul></article>
        <article class="rounded-[24px] border border-[#A7D52C]/30 bg-[#F3F8E6] p-6"><span class="text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">Bring to A&amp;A</span><h3 class="mt-3 text-xl font-extrabold">Common material streams we purchase</h3><ul class="mt-5 space-y-3 text-sm text-[#334047]"><li v-for="item in ['Steel, cast iron and structural metal','Copper, wire, aluminum, brass and stainless','Motors, compressors, radiators and batteries','Qualifying catalytic converters and end-of-life vehicles']" :key="item" class="flex"><CheckCircle2 class="mr-2 h-4 w-4 shrink-0 text-[#759D16]" />{{ item }}</li></ul><button class="mt-6 flex h-11 items-center rounded-xl bg-[#0D2935] px-5 text-sm font-black text-white" @click="emit('open-quote')">ASK BEFORE YOU VISIT<ArrowRight class="ml-2 h-4 w-4 text-[#A7D52C]" /></button></article></div>
    </div>
  </section>
</template>
