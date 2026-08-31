<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { ArrowRight, Check, PackageCheck, Recycle } from '@lucide/vue';
import ExpandingPanels from './ExpandingPanels.vue';
import { useRouter } from 'vue-router';
import { siteConfig } from '../config/siteConfig.ts';

const emit = defineEmits<{ 'open-quote': [context?: string] }>();
const router = useRouter();

const startHereItems = [
  {
    badge: '01 / METALS',
    title: 'Scrap Metal',
    description: 'Ferrous and non-ferrous metal purchased at our Barrie yard.',
    cta: 'Explore Metals',
    href: '#what-we-buy',
    variant: 'light',
  },
  {
    badge: '02 / VEHICLES',
    title: 'Vehicle Recycling',
    description: 'Unwanted, damaged, non-running and end-of-life vehicles.',
    cta: 'Sell a Vehicle',
    href: '#what-we-buy',
    variant: 'dark',
  },
  {
    badge: '03 / COMMERCIAL',
    title: 'Commercial Scrap',
    description: 'Recurring material from contractors, dealers, businesses and suppliers.',
    cta: 'Commercial Services',
    href: '#customer-types',
    variant: 'light',
  },
  {
    badge: '04 / LOGISTICS',
    title: 'Bins & Pickup',
    description: 'Container and collection options for qualifying commercial material.',
    cta: 'Request Service',
    href: '#customer-types',
    variant: 'green',
  },
] as const;

const customerTypes = [
  {
    key: 'industrial',
    title: 'Industrial',
    desc: 'Reliable pickup, bin service and recurring scheduling for manufacturers, demolition teams, warehouses and fabrication shops.',
    bullets: ['Recurring pickup schedules', '14–40 ft bin programs', 'Volume and grade coordination'],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85',
  },
  {
    key: 'automotive',
    title: 'Dealers & Automotive',
    desc: 'Vehicle acquisition and automotive scrap purchasing for dealers, repair shops, fleets, tow operators and body shops.',
    bullets: ['Vehicle and battery intake', 'Catalytic converter purchasing', 'Recurring commercial accounts'],
    image: '/images/hero-tow-truck.webp',
  },
  {
    key: 'public',
    title: 'Public',
    desc: 'Straightforward material guidance, transparent weighing and easy access for homeowners, renovators and vehicle owners.',
    bullets: ['Clear accepted-material guidance', 'Drive-in scale process', 'Vehicle disposal options'],
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=85',
  },
] as const;

const activeMaterialId = ref(siteConfig.vehicleCategories[0].id);
const activeMaterial = computed(() => siteConfig.vehicleCategories.find(item => item.id === activeMaterialId.value) ?? siteConfig.vehicleCategories[0]);
const materialImageFailed = ref(false);
watch(activeMaterialId, () => { materialImageFailed.value = false; });
</script>

<template>
  <section id="start-here" class="start-here-section">
    <div class="start-here-container">
      <div class="start-here-heading">
        <div>
          <span class="start-here-kicker">Start here</span>
          <h2>What are you recycling today?</h2>
        </div>
        <p>Four direct routes into A&amp;A: scrap metal, vehicles for recycling, commercial material streams and container or pickup service.</p>
      </div>

      <div class="start-here-grid">
        <article
          v-for="item in startHereItems"
          :key="item.title"
          class="start-here-card"
          :class="`start-here-card--${item.variant}`"
        >
          <span class="start-here-index">{{ item.badge }}</span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
          <a :href="item.href">{{ item.cta }} ↗</a>
        </article>
      </div>
    </div>
  </section>

  <section id="customer-types" class="home-primary-section border-b border-[#0D2935]/10 bg-[#F7F8F4] px-4 py-16 sm:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="grid gap-6 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
        <div>
          <h2 class="mt-3 max-w-2xl text-4xl font-black leading-[.96] tracking-[-.04em] text-[#0D2935] sm:text-6xl">Built around the way you supply metal.</h2>
        </div>
        <p class="max-w-2xl text-base leading-8 text-[#51636B] lg:justify-self-end">Select your customer type to see the services, handling options and account relationship A&amp;A can provide from the Barrie yard.</p>
      </div>

      <div class="mt-9">
        <ExpandingPanels
          :panels="customerTypes"
          action-label="Discuss this program"
          @select="key => emit('open-quote', customerTypes.find(customer => customer.key === key)?.title)"
        />
      </div>

    </div>
  </section>

  <section id="what-we-buy" class="home-primary-section border-b border-[#0D2935]/10 bg-white px-4 py-16 sm:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div><h2 class="mt-3 max-w-2xl text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-5xl">Metal streams accepted at the Barrie yard.</h2></div>
        <button class="inline-flex h-11 items-center self-start rounded-xl border border-[#0D2935]/15 bg-white px-5 text-xs font-black text-[#0D2935] hover:border-[#315E3D]" @click="router.push('/what-we-buy')">VIEW FULL MATERIAL GUIDE<ArrowRight class="ml-2 h-4 w-4 text-[#78837D]" /></button>
      </div>

      <div class="mt-9" role="tablist" aria-label="Material categories">
        <div class="flex gap-2 overflow-x-auto rounded-2xl border border-[#0D2935]/10 bg-[#EEF2EE] p-1.5">
          <button
            v-for="material in siteConfig.vehicleCategories"
            :id="`material-tab-${material.id}`"
            :key="material.id"
            type="button"
            role="tab"
            :aria-selected="activeMaterialId === material.id"
            aria-controls="material-panel"
            class="shrink-0 rounded-xl px-4 py-3 text-xs font-black transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E3D]"
            :class="activeMaterialId === material.id ? 'bg-white text-[#0D2935] shadow-sm' : 'text-[#51636B] hover:text-[#0D2935]'"
            @click="activeMaterialId=material.id"
          >{{ material.title }}</button>
        </div>
      </div>

      <article
        id="material-panel"
        role="tabpanel"
        :aria-labelledby="`material-tab-${activeMaterial.id}`"
        class="shadcn-card mt-4 grid overflow-hidden rounded-[28px] border border-[#0D2935]/10 bg-white/95 shadow-[0_24px_70px_rgba(13,41,53,.11)] lg:grid-cols-[.88fr_1.12fr]"
      >
        <div class="relative min-h-[300px] overflow-hidden bg-[#0D2935] lg:min-h-[430px]">
          <img :src="materialImageFailed ? '/images/hero-tow-truck.webp' : activeMaterial.image" :alt="activeMaterial.title" class="absolute inset-0 h-full w-full object-cover" @error="materialImageFailed=true" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#0D2935]/75 via-transparent to-transparent" /><span class="absolute bottom-5 left-5 inline-flex items-center rounded-full bg-[#315E3D] px-3 py-1.5 text-[10px] font-black text-[#0D2935]"><PackageCheck class="mr-1.5 h-3.5 w-3.5" />A&amp;A material stream</span>
        </div>
        <div class="flex flex-col">
          <header class="border-b border-[#0D2935]/10 p-6 sm:p-8"><h3 class="mt-2 text-2xl font-black text-[#0D2935] sm:text-3xl">{{ activeMaterial.title }}</h3><p class="mt-4 leading-7 text-[#51636B]">{{ activeMaterial.description }}</p></header>
          <div class="grid flex-1 gap-6 p-6 sm:grid-cols-2 sm:p-8"><div><span class="text-xs text-[#687277]">Valuation basis</span><strong class="mt-2 block text-sm text-[#0D2935]">{{ activeMaterial.typicalWeight }}</strong></div><ul class="space-y-2"><li v-for="point in activeMaterial.bulletPoints" :key="point" class="flex text-sm font-bold text-[#334047]"><Check class="mr-2 mt-0.5 h-4 w-4 shrink-0 text-[#78837D]" />{{ point }}</li></ul></div>
          <footer class="flex flex-col gap-3 border-t border-[#0D2935]/10 bg-[#F4F7F2] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"><span class="flex items-center text-xs font-bold text-[#51636B]"><Recycle class="mr-2 h-4 w-4 text-[#78837D]" />Drop-off or arranged pickup</span><button class="inline-flex h-11 items-center justify-center rounded-xl bg-[#0D2935] px-5 text-xs font-black text-white" @click="emit('open-quote',activeMaterial.title)">ASK ABOUT THIS MATERIAL<ArrowRight class="ml-2 h-4 w-4 text-[#A9B4AD]" /></button></footer>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.start-here-section {
  position: relative;
  padding: 120px 0;
  color: #111411;
  background: #f1efe8;
}

.start-here-container {
  width: min(calc(100% - 40px), 1440px);
  margin-inline: auto;
}

.start-here-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 46px;
}

.start-here-heading h2 {
  max-width: 900px;
  margin: 0;
  color: #111411;
  font-size: clamp(2.8rem, 5.2vw, 5.8rem);
  line-height: .92;
  letter-spacing: -.055em;
}

.start-here-heading > p {
  max-width: 560px;
  margin: 0;
  color: #565d57;
  font-size: 1rem;
  line-height: 1.5;
}

.start-here-kicker {
  display: block;
  margin-bottom: 10px;
  color: #466f56;
  font-size: .75rem;
  font-weight: 800;
  letter-spacing: .18em;
  text-transform: uppercase;
}

.start-here-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.start-here-card {
  position: relative;
  min-height: 390px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border: 1px solid rgba(17, 20, 17, .12);
  border-radius: 22px;
  padding: 20px;
  color: #111411;
  background: #fff;
  transition: transform .35s ease;
}

.start-here-card:hover { transform: translateY(-8px); }

.start-here-card::after {
  position: absolute;
  right: -70px;
  bottom: -80px;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: radial-gradient(circle, #b9c8bd, transparent 65%);
  content: '';
  transition: transform .4s ease;
}

.start-here-card:hover::after { transform: scale(1.4); }
.start-here-card--dark { color: #fff; background: #151916; }
.start-here-card--green { color: #fff; background: #274b37; }
.start-here-index { font-size: .68rem; letter-spacing: .15em; }

.start-here-card h3 {
  margin: 0;
  color: inherit;
  font-size: clamp(1.35rem, 2vw, 2rem);
  line-height: 1;
}

.start-here-card p {
  margin: 14px 0 0;
  color: #565d57;
  line-height: 1.5;
}

.start-here-card--dark p { color: #b8c0ba; }
.start-here-card--green p { color: #c8d5cc; }

.start-here-card a {
  position: relative;
  z-index: 1;
  width: fit-content;
  color: inherit;
  font-weight: 700;
}

.start-here-card a:focus-visible {
  border-radius: 2px;
  outline: 3px solid #9ec2a6;
  outline-offset: 5px;
}

@media (max-width: 1023px) {
  .start-here-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 767px) {
  .start-here-section { padding: 80px 0; }
  .start-here-container { width: min(calc(100% - 24px), 1440px); }
  .start-here-heading { display: block; }
  .start-here-heading > p { margin-top: 22px; }
  .start-here-grid { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .start-here-card,
  .start-here-card::after { transition: none; }
}
</style>
