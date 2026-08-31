<script setup lang="ts">
import { ArrowRight, Check, ShieldAlert } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig.ts';
import SmartIndustrialImage from '../components/SmartIndustrialImage.vue';
defineEmits<{ 'open-quote':[context?:string] }>();
const rates = [
  ["P&S 4'",'$350'],['Auto Cast','$320'],['#1 Heavy Melt','$300'],['Oversized P&S','$295'],['Dealer Clips','$230'],['Shred','$220'],['White Goods','$190'],['Complete Cars','$250'],['Incomplete Cars','$210'],
];
</script>
<template>
  <main>
    <section class="bg-[#071e2a] px-4 pb-20 pt-36 text-white sm:pb-24 sm:pt-44"><div class="mx-auto max-w-7xl"><h1 class="mt-4 max-w-4xl text-4xl font-black tracking-[-.045em] sm:text-6xl">Scrap metal first. Vehicle recycling second.</h1><p class="mt-5 max-w-2xl leading-7 text-white/60">A&amp;A purchases ferrous and non-ferrous metal, qualifying converters, batteries and end-of-life vehicles at its Barrie yard.</p></div></section>
    <section class="bg-[#F7F8F4] px-4 py-16 sm:py-20"><div class="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"><article v-for="(item,index) in siteConfig.vehicleCategories" :key="item.id" class="overflow-hidden rounded-[24px] border border-[#0D2935]/[.07] bg-white"><div class="h-52"><SmartIndustrialImage :src="item.image" :alt="item.title" :variant="index" /></div><div class="p-6"><h2 class="mt-2 text-xl font-black text-[#0D2935]">{{item.title}}</h2><p class="mt-3 text-sm leading-6 text-[#687277]">{{item.description}}</p><ul class="mt-5 space-y-2"><li v-for="point in item.bulletPoints" :key="point" class="flex text-xs font-bold"><Check class="mr-2 h-4 w-4 shrink-0 text-[#78837D]"/>{{point}}</li></ul><button class="mt-6 flex items-center text-xs font-black text-[#78837D]" @click="$emit('open-quote',item.title)">ASK ABOUT THIS MATERIAL<ArrowRight class="ml-2 h-4 w-4"/></button></div></article></div></section>
    <section class="border-y border-[#0D2935]/10 bg-white px-4 py-16"><div class="mx-auto max-w-7xl"><div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h2 class="mt-3 text-3xl font-black text-[#0D2935]">Current yard rates</h2></div><p class="text-xs text-[#687277]">Per metric tonne · Published Aug 14, 2026 · Confirm before delivery</p></div><div class="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3"><div v-for="rate in rates" :key="rate[0]" class="flex items-center justify-between rounded-2xl border border-[#0D2935]/10 bg-[#F7F8F4] p-4"><strong>{{rate[0]}}</strong><span class="text-lg font-black text-[#78837D]">{{rate[1]}}</span></div></div><div class="mt-8 flex gap-3 rounded-2xl border border-red-900/10 bg-[#FAF7F4] p-5"><ShieldAlert class="h-5 w-5 shrink-0 text-red-700"/><p class="text-sm text-[#687277]"><strong class="text-[#0D2935]">Not purchased:</strong> spare parts, used auto parts, tires or used tires.</p></div></div></section>
  </main>
</template>
