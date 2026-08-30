<script setup lang="ts">
import { ArrowRight, Building2, CircleDollarSign, MapPinned, PackageSearch, Wrench } from '@lucide/vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const pages = [
  {path:'/pricing',title:'Pricing',label:'Current published rates',desc:'Review ferrous and vehicle rates, then estimate a load.',icon:CircleDollarSign,class:'gateway-card-dark md:col-span-2'},
  {path:'/what-we-buy',title:'What We Buy',label:'Material directory',desc:'Ferrous, non-ferrous, batteries, converters and vehicles.',icon:PackageSearch,class:'gateway-card-silver'},
  {path:'/services',title:'Services',label:'Move material',desc:'Drop-off, pickup, bins and recurring programs.',icon:Wrench,class:'gateway-card-green'},
  {path:'/service-areas',title:'Service Areas',label:'Interactive Simcoe map',desc:'Explore coverage around the physical Barrie yard.',icon:MapPinned,class:'gateway-card-light'},
  {path:'/about',title:'About A&A',label:'Established 1993',desc:'Meet the recycling operation behind the service.',icon:Building2,class:'gateway-card-photo md:col-span-2'},
];
</script>

<template>
  <section class="gateway-section px-4 py-20 sm:py-24">
    <div class="mx-auto max-w-7xl">
      <div class="gateway-heading">
        <div><span class="section-kicker">Explore A&amp;A</span><h2>Every route through the yard,<br/>clearly mapped.</h2></div>
        <p>Purpose-built pages for rates, accepted materials, service programs, regional coverage and the operation behind them.</p>
      </div>

      <div class="gateway-grid">
        <article v-for="(page,index) in pages" :key="page.path" class="gateway-card group" :class="page.class">
          <svg class="gateway-card-graphic" viewBox="0 0 320 220" fill="none" aria-hidden="true">
            <circle cx="244" cy="59" r="84" stroke="currentColor" stroke-opacity=".11"/><circle cx="244" cy="59" r="55" stroke="currentColor" stroke-opacity=".12"/><circle cx="244" cy="59" r="25" stroke="currentColor" stroke-opacity=".14"/>
            <path d="M53 184h241M98 154l42-65 45 36 48-82 55 72" stroke="currentColor" stroke-opacity=".13" stroke-width="2"/>
          </svg>
          <header><span class="gateway-icon"><component :is="page.icon" /></span><span class="gateway-index">0{{index+1}}</span></header>
          <div class="gateway-card-copy"><span>{{page.label}}</span><h3>{{page.title}}</h3><p>{{page.desc}}</p></div>
          <button @click="router.push(page.path)">Open page <ArrowRight /></button>
        </article>
      </div>
    </div>
  </section>
</template>
