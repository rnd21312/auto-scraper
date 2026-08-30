<script setup lang="ts">
import { computed, ref } from 'vue';
import { ArrowRight, Calculator, Check, ChevronDown, CircleDollarSign, Info, Scale, TrendingUp } from '@lucide/vue';

defineEmits<{ 'open-quote':[context?:string] }>();

const activeTab = ref<'ferrous'|'vehicles'>('ferrous');
const material = ref("P&S 4'");
const weight = ref(1);
const openFactor = ref('grade');

const ferrousRates = [
  {name:"P&S 4'",rate:350,note:'Prepared structural steel'},
  {name:'Auto Cast',rate:320,note:'Automotive cast iron'},
  {name:'#1 Heavy Melt',rate:300,note:'Dense prepared steel'},
  {name:'Oversized P&S',rate:295,note:'Requires additional processing'},
  {name:'Oversized Torching',rate:245,note:'Heavy oversized material'},
  {name:'Dealer Clips',rate:230,note:'Automotive body clips'},
  {name:'Shred',rate:220,note:'Light mixed ferrous'},
  {name:'White Goods',rate:190,note:'Appliances without prohibited material'},
];
const vehicleRates = [
  {name:'Complete Cars',rate:250,note:'Qualifying complete vehicles'},
  {name:'Incomplete Cars',rate:210,note:'Missing components affect value'},
];
const activeRates = computed(()=>activeTab.value==='ferrous'?ferrousRates:vehicleRates);
const selectedRate = computed(()=>[...ferrousRates,...vehicleRates].find(item=>item.name===material.value)?.rate ?? 0);
const estimate = computed(()=>Math.max(0,Number(weight.value)||0)*selectedRate.value);
const factors=[
  {id:'grade',title:'Material grade',body:'Each ferrous and non-ferrous grade has a different commodity value and processing requirement.'},
  {id:'weight',title:'Verified net weight',body:'The loaded vehicle is weighed, unloaded and reweighed. The difference is the delivered material quantity.'},
  {id:'market',title:'Current market',body:'Published rates move with commodity markets and may change without notice. Confirm before delivery.'},
  {id:'condition',title:'Preparation and contamination',body:'Oversized, mixed or contaminated material may fall into a different grade or require extra processing.'},
];
function switchTab(tab:'ferrous'|'vehicles') { activeTab.value=tab; material.value=(tab==='ferrous'?ferrousRates:vehicleRates)[0].name; }
</script>

<template>
  <main id="main-content" class="bg-[#F4F6F5]">
    <section class="relative overflow-hidden bg-[#071e2a] px-4 pb-20 pt-36 text-white sm:pb-28 sm:pt-44"><div class="absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#759D16]/15 blur-3xl"/><div class="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-end"><div><span class="inline-flex items-center rounded-full border border-white/10 bg-white/[.06] px-3 py-1.5 text-[10px] font-black uppercase tracking-[.18em] text-[#A7D52C]"><TrendingUp class="mr-2 h-3.5 w-3.5"/>Published Aug 14, 2026</span><h1 class="mt-5 max-w-4xl text-4xl font-black tracking-[-.045em] sm:text-6xl">Clear published rates. Final value at the scale.</h1><p class="mt-5 max-w-2xl leading-7 text-white/65">Use current ferrous pricing as a planning guide. Grade, verified net weight and the market at delivery determine the final transaction.</p></div><div class="rounded-[24px] border border-white/10 bg-white/[.06] p-5 backdrop-blur-xl"><div class="flex items-center justify-between"><span class="text-xs font-bold text-white/55">Pricing basis</span><Scale class="h-5 w-5 text-[#A7D52C]"/></div><strong class="mt-5 block text-3xl font-black">CAD / metric tonne</strong><p class="mt-2 text-xs leading-5 text-white/55">Call the Barrie yard before a large delivery or commercial pickup.</p></div></div></section>

    <section class="px-4 py-16 sm:py-20"><div class="mx-auto max-w-7xl"><div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Rate Board</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">Choose a pricing stream</h2></div><div class="inline-flex rounded-xl border border-[#0D2935]/10 bg-white p-1 shadow-sm" role="tablist" aria-label="Pricing categories"><button v-for="tab in [{id:'ferrous',label:'Ferrous metals'},{id:'vehicles',label:'Vehicles'}]" :key="tab.id" class="cursor-pointer rounded-lg px-4 py-2.5 text-xs font-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#759D16]" :class="activeTab===tab.id?'bg-[#0D2935] text-white':'text-[#687277] hover:bg-[#EEF1EB]'" role="tab" :aria-selected="activeTab===tab.id" @click="switchTab(tab.id as 'ferrous'|'vehicles')">{{tab.label}}</button></div></div>
      <div class="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><article v-for="(rate,index) in activeRates" :key="rate.name" class="group flex min-h-52 flex-col overflow-hidden rounded-[22px] border bg-white shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-[#759D16]/50 hover:shadow-lg" :class="index===0?'border-[#759D16]/40 ring-1 ring-[#759D16]/10':'border-[#0D2935]/[.07]'"><header class="flex items-start justify-between gap-4 border-b border-[#0D2935]/[.07] p-5"><div><span class="text-[9px] font-black uppercase tracking-[.16em] text-[#759D16]">{{index===0?'Reference grade':'Published rate'}}</span><h3 class="mt-2 text-base font-black text-[#0D2935]">{{rate.name}}</h3></div><CircleDollarSign class="h-5 w-5 shrink-0 text-[#759D16]"/></header><div class="flex-1 p-5"><strong class="text-3xl font-black tracking-[-.04em] text-[#0D2935]">${{rate.rate}}</strong><span class="ml-1 text-xs font-bold text-[#687277]">/ MT</span><p class="mt-3 text-xs leading-5 text-[#687277]">{{rate.note}}</p></div><footer class="border-t border-[#0D2935]/[.07] bg-[#F8FAF9] px-5 py-3 text-[10px] font-bold text-[#51636B]">Final grade confirmed at intake</footer></article></div></div></section>

    <section class="border-y border-[#0D2935]/10 bg-white px-4 py-16 sm:py-20"><div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.85fr_1.15fr]"><article class="rounded-[28px] bg-[#0D2935] p-6 text-white shadow-xl sm:p-8"><header class="flex items-center justify-between"><div><span class="text-[10px] font-black uppercase tracking-[.17em] text-[#A7D52C]">Planning Calculator</span><h2 class="mt-2 text-2xl font-black">Estimate a load</h2></div><Calculator class="h-7 w-7 text-[#A7D52C]"/></header><div class="mt-7 grid gap-4 sm:grid-cols-2"><label class="text-xs font-bold text-white/70">Material<select v-model="material" class="mt-2 h-12 w-full rounded-xl border border-white/10 bg-white/[.08] px-3 text-sm text-white outline-none focus:border-[#A7D52C]"><option v-for="rate in [...ferrousRates,...vehicleRates]" :key="rate.name" class="text-[#0D2935]">{{rate.name}}</option></select></label><label class="text-xs font-bold text-white/70">Estimated metric tonnes<input v-model.number="weight" type="number" min="0" step=".1" class="mt-2 h-12 w-full rounded-xl border border-white/10 bg-white/[.08] px-3 text-sm text-white outline-none focus:border-[#A7D52C]"/></label></div><div class="mt-6 rounded-2xl border border-[#A7D52C]/25 bg-[#A7D52C]/10 p-5"><span class="text-[10px] font-black uppercase tracking-[.16em] text-[#A7D52C]">Planning estimate</span><strong class="mt-2 block text-4xl font-black">${{estimate.toLocaleString('en-CA',{maximumFractionDigits:2})}}</strong><p class="mt-2 text-[11px] leading-5 text-white/55">Not a quote. Final value depends on verified grade, net scale weight and the market at delivery.</p></div><button class="mt-6 flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#A7D52C] text-sm font-black text-[#071e2a] transition-colors hover:bg-[#b7de4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" @click="$emit('open-quote',material)">CONFIRM WITH THE YARD<ArrowRight class="ml-2 h-4 w-4"/></button></article>
        <div><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">How Pricing Works</span><h2 class="mt-3 text-3xl font-black text-[#0D2935]">What changes the final value?</h2><div class="mt-7 divide-y divide-[#0D2935]/10 border-y border-[#0D2935]/10"><article v-for="factor in factors" :key="factor.id"><button class="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-black text-[#0D2935] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#759D16]" :aria-expanded="openFactor===factor.id" @click="openFactor=openFactor===factor.id?'':factor.id">{{factor.title}}<ChevronDown class="h-5 w-5 shrink-0 text-[#759D16] transition-transform" :class="openFactor===factor.id&&'rotate-180'"/></button><p v-if="openFactor===factor.id" class="pb-5 pr-10 text-sm leading-7 text-[#51636B]">{{factor.body}}</p></article></div><div class="mt-6 flex gap-3 rounded-2xl border border-[#759D16]/20 bg-[#F2F7E8] p-4"><Info class="h-5 w-5 shrink-0 text-[#759D16]"/><p class="text-xs leading-6 text-[#51636B]">Non-ferrous metals, batteries and catalytic converters require material-specific assessment. Contact A&amp;A before delivery for current buying information.</p></div></div></div></section>
  </main>
</template>
