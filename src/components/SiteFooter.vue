<script setup lang="ts">
import { Clock3, Mail, MapPin, Phone, Recycle, ShieldCheck } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig';
defineEmits<{ 'open-quote': [] }>();
function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }
</script>

<template>
  <footer class="bg-[#091E27] pb-24 pt-14 text-white md:pb-8">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-4">
        <div><div class="flex items-center gap-3"><span class="text-lg font-black text-[#A7D52C]">AS</span><div><strong class="block text-lg">AUTO <span class="text-[#A7D52C]">SCRAPPERS</span></strong><span class="text-[9px] uppercase tracking-[.16em] text-white/45">A&A Autowreckers & Metals</span></div></div><p class="mt-5 text-sm leading-6 text-white/55">Toronto and GTA automotive recycling with free towing and payment on pickup.</p><span class="mt-4 inline-flex items-center text-[10px] font-bold text-[#A7D52C]"><Recycle class="mr-1.5 h-3.5 w-3.5" />Closed-loop recycling</span></div>
        <div><h3 class="text-sm font-extrabold">Services</h3><div class="mt-4 grid gap-2 text-sm text-white/55"><button v-for="item in ['Scrap Car Removal','Cash for Junk Cars','Accident Damaged Vehicles','Non-Running Car Towing','Commercial Fleet Scrapping']" :key="item" class="text-left hover:text-[#A7D52C]" @click="$emit('open-quote')">{{ item }}</button></div></div>
        <div><h3 class="text-sm font-extrabold">Information</h3><div class="mt-4 grid gap-2 text-sm text-white/55"><button v-for="item in [['how-it-works','How It Works'],['vehicles-we-buy','Vehicles We Buy'],['value-factors','What Determines Value'],['recycling','Recycling Process'],['faq','Frequently Asked Questions'],['resources','Ontario Scrap Guides']]" :key="item[0]" class="text-left hover:text-[#A7D52C]" @click="scrollTo(item[0])">{{ item[1] }}</button></div></div>
        <div><h3 class="text-sm font-extrabold">GTA Dispatch Hub</h3><div class="mt-4 space-y-4 text-sm"><a :href="`tel:${siteConfig.contact.phoneRaw}`" class="flex items-start text-white/65 hover:text-[#A7D52C]"><Phone class="mr-3 mt-0.5 h-4 w-4 shrink-0 text-[#A7D52C]" /><span><small class="block text-[9px] uppercase tracking-wider text-white/35">Direct phone</small>{{ siteConfig.contact.phoneFormatted }}</span></a><a :href="`mailto:${siteConfig.contact.email}`" class="flex items-start text-white/65 hover:text-[#A7D52C]"><Mail class="mr-3 mt-0.5 h-4 w-4 shrink-0 text-[#A7D52C]" /><span><small class="block text-[9px] uppercase tracking-wider text-white/35">Email</small>{{ siteConfig.contact.email }}</span></a><div class="flex items-start text-white/65"><Clock3 class="mr-3 mt-0.5 h-4 w-4 shrink-0 text-[#A7D52C]" /><span><small class="block text-[9px] uppercase tracking-wider text-white/35">Hours</small>{{ siteConfig.contact.hours }}</span></div><div class="flex items-start text-white/65"><MapPin class="mr-3 mt-0.5 h-4 w-4 shrink-0 text-[#A7D52C]" /><span>Toronto, Peel, York, Durham & Halton</span></div></div></div>
      </div>
      <div class="flex flex-col justify-between gap-3 pt-6 text-[10px] text-white/35 sm:flex-row"><span>© 2026 {{ siteConfig.legalName }}. All rights reserved.</span><span class="flex items-center"><ShieldCheck class="mr-1.5 h-3.5 w-3.5 text-[#A7D52C]" />Ontario Regulated Recycler</span></div>
      <div class="mt-3 text-[8px] text-white/20"><a href="https://sketchfab.com/3d-models/earth-wars-g2-scrapper-237b3777f2dd489981473a0c86292eb5" target="_blank" rel="noreferrer" class="hover:text-white/45">Scrapper by OrangeSauceu</a><span class="mx-1">·</span><a href="https://sketchfab.com/3d-models/fantasy-sky-background-15c79bb2fc1147128039fe4ff90fd5a0" target="_blank" rel="noreferrer" class="hover:text-white/45">Fantasy Sky by Hannes Delbeke</a><span class="ml-1">· CC BY 4.0</span></div>
    </div>
  </footer>
</template>
