<script setup lang="ts">
import { computed, ref } from 'vue';
import { ArrowRight, Award, Car, Check, CheckCircle2, Clock3, DollarSign, Factory, Flame, MapPin, Recycle, Scale, ShieldCheck, Sparkles, TrendingUp, Truck, Wrench, Zap } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig';

const emit = defineEmits<{ 'open-quote': [context?: string] }>();
const activeVehicleId = ref(siteConfig.vehicleCategories[0].id);
const activeVehicle = computed(() => siteConfig.vehicleCategories.find((item) => item.id === activeVehicleId.value)!);
const activeRecyclingStep = ref(0);
const processSteps = [
  { number:'01', title:'Get Your Quote', timing:'Under 15 Minutes', description:'Tell us the year, make, model, condition and GTA location. We compare recoverable metal and component value to provide a clear offer.', icon:Car },
  { number:'02', title:'Schedule Free Pickup', timing:'Same-Day or Next-Day', description:'Choose a convenient two-hour window. Our licensed operator arrives with the right flatbed or wheel-lift equipment.', icon:Truck },
  { number:'03', title:'Get Paid on the Spot', timing:'Instant at Pickup', description:'Receive cash or Interac e-Transfer before the vehicle leaves, with assistance for the Ontario ownership transfer.', icon:DollarSign },
];
const valueIcons = [Scale, Flame, Car, CheckCircle2, TrendingUp, MapPin];

</script>

<template>
  <section id="why-choose-us" class="bg-[#F7F8F4] py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-3xl text-center"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">The Auto Scrappers Standard</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">A Better Way to Scrap Your Car</h2><p class="mt-4 text-[#687277]">Transparent offers, professional recovery equipment and responsible Ontario recycling from first call to final pickup.</p></div>
      <div class="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <article v-for="(item,index) in [
          {title:'Fast, Transparent Quotes',desc:'Real valuations with no curbside deductions.',icon:Zap},
          {title:'100% Free Vehicle Pickup',desc:'Flatbed recovery across every GTA zone.',icon:Truck},
          {title:'Any Vehicle Condition',desc:'Running, collision-damaged, rusted or incomplete.',icon:Wrench},
          {title:'Responsible Recycling',desc:'Licensed depollution and material recovery.',icon:Recycle}
        ]" :key="item.title" class="group rounded-[22px] border border-[#0D2935]/[.07] bg-white p-5 transition-all hover:-translate-y-1">
          <div class="flex items-center justify-between"><component :is="item.icon" class="h-6 w-6 text-[#759D16]" /><span class="text-xs font-black text-[#0D2935]/20">0{{ index+1 }}</span></div><h3 class="mt-5 text-lg font-extrabold text-[#0D2935]">{{ item.title }}</h3><p class="mt-2 text-sm leading-6 text-[#687277]">{{ item.desc }}</p><div class="mt-5 flex items-center text-xs font-bold text-[#759D16]"><ShieldCheck class="mr-1.5 h-4 w-4" />GTA service guarantee</div>
        </article>
      </div>
      <div class="mt-8 flex flex-col items-center justify-between gap-5 rounded-[24px] bg-[#0D2935] p-6 text-white sm:flex-row sm:px-8"><div><h3 class="text-xl font-extrabold">Ready to find out what your car is worth?</h3><p class="mt-1 text-sm text-white/60">A no-obligation estimate takes less than 60 seconds.</p></div><button class="flex h-12 shrink-0 items-center rounded-xl bg-[#A7D52C] px-5 text-sm font-black text-[#0D2935]" @click="emit('open-quote')">GET A FREE QUOTE<ArrowRight class="ml-2 h-4 w-4" /></button></div>
    </div>
  </section>

  <section id="how-it-works" class="border-y border-[#0D2935]/10 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Simple 3-Step Process</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">From Quote to Cash in Three Steps</h2></div>
      <div class="mt-10 grid gap-5 lg:grid-cols-3">
        <article v-for="step in processSteps" :key="step.number" class="relative overflow-hidden rounded-[24px] border border-[#0D2935]/[.07] bg-[#F7F8F4] p-6">
          <span class="absolute right-4 top-2 text-6xl font-black text-[#0D2935]/[.05]">{{ step.number }}</span><component :is="step.icon" class="h-8 w-8 text-[#759D16]" /><span class="mt-5 block text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">{{ step.timing }}</span><h3 class="mt-2 text-xl font-extrabold text-[#0D2935]">{{ step.title }}</h3><p class="mt-3 text-sm leading-6 text-[#687277]">{{ step.description }}</p><div class="mt-5 flex items-center text-xs font-bold"><Check class="mr-1.5 h-4 w-4 text-[#759D16]" />No hidden fees</div>
        </article>
      </div>
      <div class="mt-7 rounded-2xl border border-[#A7D52C]/30 bg-[#F3F8E6] p-5 text-sm text-[#334047]"><strong class="text-[#0D2935]">Ontario pickup checklist:</strong> Vehicle permit, valid photo ID and keys if available. We can still recover many vehicles without keys.</div>
    </div>
  </section>

  <section id="vehicles-we-buy" class="bg-[#F7F8F4] py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-3xl text-center"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Vehicles Accepted Across GTA</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">We Buy Vehicles in Almost Any Condition</h2></div>
      <div class="mt-8 flex gap-2 overflow-x-auto pb-2"><button v-for="category in siteConfig.vehicleCategories" :key="category.id" class="shrink-0 rounded-xl border px-4 py-3 text-xs font-bold transition-colors" :class="activeVehicleId === category.id ? 'border-[#0D2935] bg-[#0D2935] text-white' : 'border-[#0D2935]/10 bg-white text-[#334047] hover:border-[#A7D52C]'" @click="activeVehicleId=category.id">{{ category.title }}</button></div>
      <div class="mt-5 grid overflow-hidden rounded-[28px] border border-[#0D2935]/10 bg-white shadow-xl lg:grid-cols-[.9fr_1.1fr]">
        <div class="relative min-h-[300px] overflow-hidden lg:min-h-[440px]"><img :src="activeVehicle.image" :alt="activeVehicle.title" class="absolute inset-0 h-full w-full object-cover" /><div class="absolute inset-0 bg-gradient-to-t from-[#0D2935]/70 to-transparent" /><span class="absolute bottom-5 left-5 rounded-full bg-[#A7D52C] px-3 py-1.5 text-[10px] font-black text-[#0D2935]">GTA Removal Qualified</span></div>
        <div class="p-6 sm:p-8 lg:p-10"><span class="text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">{{ activeVehicle.subtitle }}</span><h3 class="mt-2 text-2xl font-black text-[#0D2935] sm:text-3xl">{{ activeVehicle.title }}</h3><p class="mt-4 leading-7 text-[#687277]">{{ activeVehicle.description }}</p><div class="mt-5 grid gap-3 border-y border-[#0D2935]/[.07] py-4 sm:grid-cols-2"><div><span class="text-[10px] uppercase tracking-wider text-[#687277]">Est. weight</span><strong class="mt-1 block text-sm">{{ activeVehicle.typicalWeight }}</strong></div><div><span class="text-[10px] uppercase tracking-wider text-[#687277]">Typical state</span><strong class="mt-1 block text-sm">Any condition</strong></div></div><ul class="mt-5 space-y-2"><li v-for="point in activeVehicle.bulletPoints" :key="point" class="flex text-sm font-semibold"><Check class="mr-2 mt-0.5 h-4 w-4 shrink-0 text-[#759D16]" />{{ point }}</li></ul><button class="mt-7 flex h-12 items-center rounded-xl bg-[#A7D52C] px-5 text-sm font-black" @click="emit('open-quote',activeVehicle.title)">GET QUOTE FOR THIS VEHICLE<ArrowRight class="ml-2 h-4 w-4" /></button></div>
      </div>
    </div>
  </section>

  <section id="value-factors" class="border-y border-[#0D2935]/10 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Pricing Transparency</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">What Determines Your Scrap Car’s Value?</h2><p class="mt-4 text-[#687277]">Offers are based on recoverable metal, reusable components, completeness and current Southern Ontario markets.</p></div>
      <div class="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3"><article v-for="(factor,index) in siteConfig.valueFactors" :key="factor.title" class="rounded-[20px] border border-[#0D2935]/[.07] bg-[#F7F8F4] p-5"><div class="flex items-center justify-between"><component :is="valueIcons[index]" class="h-6 w-6 text-[#759D16]" /><span class="text-[9px] font-black uppercase text-[#687277]">{{ factor.impact }}</span></div><h3 class="mt-4 text-lg font-extrabold">{{ factor.title }}</h3><p class="mt-2 text-sm leading-6 text-[#687277]">{{ factor.description }}</p></article></div>
    </div>
  </section>

  <section id="recycling" class="relative overflow-hidden py-16 text-[#0D2935] sm:py-20">
    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Closed-Loop Automotive Ecology</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] sm:text-4xl">Your Old Car Doesn’t Have to Become Landfill Waste</h2><p class="mt-4 text-[#51636B]">Every vehicle enters a regulated depollution and material-recovery lifecycle.</p></div>
      <div class="mt-9 grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><div class="space-y-2"><button v-for="(step,index) in siteConfig.recyclingSteps" :key="step.step" class="flex w-full items-center rounded-2xl border p-3.5 text-left transition-colors" :class="activeRecyclingStep === index ? 'border-[#0D2935] bg-[#0D2935] text-white' : 'border-[#0D2935]/10 bg-[#E7F0EC] hover:border-[#759D16]'" @click="activeRecyclingStep=index"><span class="mr-3 text-xs font-black text-[#A7D52C]">0{{ step.step }}</span><span class="text-sm font-bold">{{ step.title }}</span></button></div>
        <article class="rounded-[26px] border border-[#0D2935]/10 bg-[#E7F0EC] p-6 sm:p-8"><Factory class="h-7 w-7 text-[#759D16]" /><span class="mt-6 block text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">Stage {{ siteConfig.recyclingSteps[activeRecyclingStep].step }} Protocol</span><h3 class="mt-2 text-2xl font-extrabold">{{ siteConfig.recyclingSteps[activeRecyclingStep].title }}</h3><p class="mt-4 leading-7 text-[#51636B]">{{ siteConfig.recyclingSteps[activeRecyclingStep].desc }}</p><div class="mt-6 text-xs font-bold text-[#759D16]">{{ siteConfig.recyclingSteps[activeRecyclingStep].badge }}</div></article></div>
      <button class="mt-8 flex h-12 items-center rounded-xl bg-[#A7D52C] px-5 text-sm font-black text-[#0D2935]" @click="emit('open-quote')">RECYCLE MY VEHICLE FOR CASH<ArrowRight class="ml-2 h-4 w-4" /></button>
    </div>
  </section>

  <section id="before-after" class="border-b border-[#0D2935]/10 bg-white py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-3xl text-center"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Driveway Transformation</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">From Unwanted Vehicle to Clear Space & Cash</h2></div>
      <div class="mt-9 grid gap-5 lg:grid-cols-2"><article class="rounded-[24px] border border-red-900/10 bg-[#FAF7F4] p-6"><span class="text-[10px] font-black uppercase tracking-[.16em] text-red-700">Before Auto Scrappers</span><h3 class="mt-3 text-xl font-extrabold">An unwanted car occupies valuable space</h3><ul class="mt-5 space-y-3 text-sm text-[#687277]"><li v-for="item in ['Driveway or garage space remains blocked','Fluid leaks and battery hazards can develop','Private buyers waste time and create uncertainty','Vehicle value continues to depreciate']" :key="item" class="flex"><span class="mr-2 mt-1 h-2 w-2 shrink-0 rounded-full bg-red-600" />{{ item }}</li></ul></article>
        <article class="rounded-[24px] border border-[#A7D52C]/30 bg-[#F3F8E6] p-6"><span class="text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">After Pickup</span><h3 class="mt-3 text-xl font-extrabold">Instant payment and a clear driveway</h3><ul class="mt-5 space-y-3 text-sm text-[#334047]"><li v-for="item in ['100% free professional towing','Cash or Interac e-Transfer on pickup','Ontario transfer paperwork assistance','Eco-compliant recycling and material recovery']" :key="item" class="flex"><CheckCircle2 class="mr-2 h-4 w-4 shrink-0 text-[#759D16]" />{{ item }}</li></ul><button class="mt-6 flex h-11 items-center rounded-xl bg-[#0D2935] px-5 text-sm font-black text-white" @click="emit('open-quote')">CLEAR MY DRIVEWAY<ArrowRight class="ml-2 h-4 w-4 text-[#A7D52C]" /></button></article></div>
    </div>
  </section>
</template>
