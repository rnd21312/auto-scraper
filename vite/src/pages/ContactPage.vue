<script setup lang="ts">
import { computed, ref } from 'vue';
import { Building2, Car, Clock3, Mail, MapPin, Phone, UserRound } from '@lucide/vue';
import QuoteForm from '../components/QuoteForm.vue';
import { siteConfig } from '../config/siteConfig.ts';

const inquiry=ref<'public'|'commercial'|'vehicle'>('public');
const inquiryContext=computed(()=>({public:'Public scrap-metal drop-off',commercial:'Commercial pickup or bin program',vehicle:'End-of-life vehicle inquiry'})[inquiry.value]);
const choices=[
  {id:'public',label:'Public',desc:'Drop-off and material questions',icon:UserRound},
  {id:'commercial',label:'Commercial',desc:'Pickup, bins and accounts',icon:Building2},
  {id:'vehicle',label:'Vehicle',desc:'Qualifying end-of-life vehicles',icon:Car},
] as const;
</script>

<template>
  <main id="main-content" class="bg-[#F4F6F5]">
    <section class="relative overflow-hidden bg-[#071e2a] px-4 pb-20 pt-36 text-white sm:pb-28 sm:pt-44"><div class="absolute -right-20 top-16 h-80 w-80 rounded-full bg-[#315E3D]/10 blur-3xl"/><div class="relative mx-auto max-w-7xl"><h1 class="mt-5 max-w-4xl text-4xl font-black tracking-[-.045em] sm:text-6xl">Tell the yard what you’re bringing.</h1><p class="mt-5 max-w-2xl leading-7 text-white/65">Ask about accepted material, current pricing, pickup, bins, vehicles or a recurring commercial account.</p></div></section>

    <section class="px-4 py-16 sm:py-20"><div class="mx-auto max-w-7xl"><div class="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3"><a :href="`tel:${siteConfig.contact.phoneRaw}`" class="group flex min-h-32 items-center gap-4 rounded-[22px] border border-[#0D2935]/[.07] bg-white p-5 shadow-sm transition-[border-color,box-shadow] hover:border-[#315E3D]/40 hover:shadow-lg"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8EEE9]"><Phone class="h-5 w-5 text-[#78837D]"/></span><span><small class="text-xs text-[#78837D]">Call the yard</small><strong class="mt-2 block text-lg text-[#0D2935]">{{siteConfig.contact.phoneFormatted}}</strong></span></a><a :href="`mailto:${siteConfig.contact.email}`" class="group flex min-h-32 items-center gap-4 rounded-[22px] border border-[#0D2935]/[.07] bg-[#E3EADC] p-5 shadow-sm transition-[border-color,box-shadow] hover:border-[#315E3D]/40 hover:shadow-lg"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/70"><Mail class="h-5 w-5 text-[#78837D]"/></span><span class="min-w-0"><small class="text-xs text-[#78837D]">Email</small><strong class="mt-2 block truncate text-sm text-[#0D2935]">{{siteConfig.contact.email}}</strong></span></a><a href="https://www.google.com/maps/search/?api=1&query=456+Tiffin+Street+Barrie+Ontario" target="_blank" rel="noreferrer" class="group flex min-h-32 items-center gap-4 rounded-[22px] bg-[#0D2935] p-5 text-white shadow-sm transition-shadow hover:shadow-lg"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10"><MapPin class="h-5 w-5 text-[#A9B4AD]"/></span><span><small class="text-xs text-[#A9B4AD]">Get directions</small><strong class="mt-2 block text-sm">456 Tiffin Street, Barrie</strong></span></a></div>

      <div class="mt-8 grid gap-8 lg:grid-cols-[.72fr_1.28fr]"><aside class="h-max overflow-hidden rounded-[26px] border border-[#0D2935]/[.07] bg-white shadow-sm"><header class="border-b border-[#0D2935]/[.07] bg-[#0D2935] p-6 text-white"><h2 class="text-xl font-black">Choose your inquiry</h2><p class="mt-2 text-xs leading-5 text-white/55">The form will start with the correct service context.</p></header><div class="space-y-2 p-4" role="tablist" aria-label="Inquiry type"><button v-for="choice in choices" :key="choice.id" class="flex min-h-16 w-full cursor-pointer items-center gap-3 rounded-xl border px-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E3D]" :class="inquiry===choice.id?'border-[#315E3D] bg-[#E8EEE9]':'border-[#0D2935]/10 hover:border-[#315E3D]/40'" role="tab" :aria-selected="inquiry===choice.id" @click="inquiry=choice.id"><component :is="choice.icon" class="h-5 w-5 shrink-0 text-[#78837D]"/><span><strong class="block text-sm text-[#0D2935]">{{choice.label}}</strong><small class="mt-1 block text-[10px] text-[#51636B]">{{choice.desc}}</small></span></button></div><footer class="space-y-4 border-t border-[#0D2935]/[.07] bg-[#F7F9F8] p-5 text-xs text-[#51636B]"><div class="flex items-start"><Clock3 class="mr-3 h-4 w-4 shrink-0 text-[#78837D]"/>{{siteConfig.contact.hours}}</div><div class="flex items-start"><MapPin class="mr-3 h-4 w-4 shrink-0 text-[#78837D]"/>{{siteConfig.contact.licensedLocation}}</div></footer></aside><QuoteForm :key="inquiry" :initial-vehicle="inquiryContext"/></div></div></section>
  </main>
</template>
