<script setup lang="ts">
import { ref } from 'vue';
import { ArrowRight, CheckCircle2, MapPin, Phone, Search, ShieldCheck } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig';

const emit = defineEmits<{ 'open-quote': [context?: string] }>();
const query = ref('');
const result = ref<{ found: boolean; location?: string; region?: string }>();

function search() {
  const clean = query.value.trim().toLowerCase();
  if (!clean) return;
  for (const region of siteConfig.serviceRegions) {
    for (const city of region.cities) {
      if (city.name.toLowerCase().includes(clean) || city.slug.includes(clean) || city.postalPrefixes?.some((prefix) => clean.startsWith(prefix.toLowerCase()))) {
        result.value = { found: true, location: city.name, region: region.regionName };
        return;
      }
    }
  }
  result.value = { found: false };
}
</script>

<template>
  <section id="service-areas" class="bg-[#F7F8F4] py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-3xl text-center"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Local GTA Coverage</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-4xl">Scrap Car Removal Across Toronto & the GTA</h2><p class="mt-4 text-[#687277]">Our flatbed and wheel-lift network covers all five Greater Toronto Area regions daily.</p></div>
      <div class="mt-9 rounded-[26px] bg-[#0D2935] p-5 text-white sm:p-7">
        <div class="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]"><div><span class="text-[10px] font-black uppercase tracking-[.16em] text-[#A7D52C]">Instant Location Check</span><h3 class="mt-2 text-xl font-extrabold">Check pickup in your neighbourhood</h3><p class="mt-2 text-sm leading-6 text-[#C7D6D8]">Enter a city, borough or the first three characters of your postal code.</p></div><form class="flex flex-col gap-2 sm:flex-row" @submit.prevent="search"><div class="relative flex-1"><MapPin class="absolute left-3 top-3.5 h-5 w-5 text-[#A7D52C]" /><input id="service-area-search-input" v-model="query" class="h-12 w-full rounded-xl border border-[#365461] bg-[#163844] pl-10 pr-3 text-sm text-white placeholder:text-[#91A9B2]" placeholder="Toronto, Brampton or M4C" /></div><button id="service-area-check-btn" class="flex h-12 items-center justify-center rounded-xl bg-[#A7D52C] px-5 text-sm font-black text-[#0D2935]"><Search class="mr-2 h-4 w-4" />CHECK MY AREA</button></form></div>
        <div v-if="result" class="mt-5 border-t border-white/10 pt-4">
          <div v-if="result.found" class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div class="flex items-center"><CheckCircle2 class="mr-3 h-7 w-7 text-[#A7D52C]" /><div><strong class="block">Yes — we service {{ result.location }}</strong><span class="text-xs text-white/55">{{ result.region }} · Free towing zone</span></div></div><button class="rounded-xl bg-[#A7D52C] px-4 py-2.5 text-xs font-black text-[#0D2935]" @click="emit('open-quote',result.location)">GET A QUOTE</button></div>
          <div v-else class="flex items-center justify-between gap-4"><span class="text-sm text-white/70">Call dispatch to confirm pickup outside the immediate GTA core.</span><a :href="`tel:${siteConfig.contact.phoneRaw}`" class="shrink-0 text-sm font-black text-[#A7D52C]">{{ siteConfig.contact.phoneFormatted }}</a></div>
        </div>
      </div>

      <div class="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <article v-for="region in siteConfig.serviceRegions" :key="region.regionName" class="rounded-[22px] border border-[#0D2935]/[.07] bg-white p-5"><div class="flex items-start justify-between"><div><span class="text-[9px] font-black uppercase tracking-[.15em] text-[#759D16]">100% Free Towing Zone</span><h3 class="mt-1 text-lg font-extrabold">{{ region.regionName }}</h3></div><MapPin class="h-5 w-5 text-[#759D16]" /></div><p class="mt-2 text-xs leading-5 text-[#687277]">{{ region.description }}</p><div class="mt-4 flex flex-wrap gap-x-3 gap-y-2"><button v-for="city in region.cities" :key="city.slug" class="border-b border-[#0D2935]/10 py-1 text-[11px] font-bold text-[#334047] hover:border-[#759D16] hover:text-[#759D16]" @click="emit('open-quote',city.name)">{{ city.name }}</button></div><div class="mt-5 flex items-center justify-between border-t border-[#0D2935]/[.07] pt-3 text-[10px] font-bold text-[#687277]"><span><ShieldCheck class="mr-1 inline h-3.5 w-3.5 text-[#759D16]" />Same-day dispatch</span><span>$0 towing</span></div></article>
      </div>
      <div class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#0D2935]/[.07] pt-6 sm:flex-row"><div><strong class="text-sm">Outside the immediate GTA core?</strong><p class="mt-1 text-xs text-[#687277]">We frequently serve Hamilton, Barrie, Guelph and Kitchener-Waterloo corridors.</p></div><a :href="`tel:${siteConfig.contact.phoneRaw}`" class="flex h-11 items-center rounded-xl bg-[#0D2935] px-4 text-sm font-black text-white"><Phone class="mr-2 h-4 w-4 text-[#A7D52C]" />Call Dispatch</a></div>
    </div>
  </section>
</template>
