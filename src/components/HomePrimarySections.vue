<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { ArrowRight, Building2, Car, Check, Factory, PackageCheck, Recycle, ShieldCheck, Truck, Users } from '@lucide/vue';
import { useRouter } from 'vue-router';
import { siteConfig } from '../config/siteConfig';

const emit = defineEmits<{ 'open-quote': [context?: string] }>();
const router = useRouter();

const customerTypes = [
  {
    id: 'industrial',
    title: 'Industrial',
    label: 'High-volume programs',
    description: 'Reliable pickup, bin service and recurring scheduling for manufacturers, demolition teams, warehouses and fabrication shops.',
    icon: Factory,
    benefits: ['Recurring pickup schedules', '14–40 ft bin programs', 'Volume and grade coordination'],
  },
  {
    id: 'automotive',
    title: 'Dealers & Automotive',
    label: 'Recurring vehicle supply',
    description: 'Vehicle acquisition and automotive scrap purchasing for dealers, repair shops, fleets, tow operators and body shops.',
    icon: Car,
    benefits: ['Vehicle and battery intake', 'Catalytic converter purchasing', 'Recurring commercial accounts'],
  },
  {
    id: 'public',
    title: 'Public',
    label: 'Simple yard drop-off',
    description: 'Straightforward material guidance, transparent weighing and easy access for homeowners, renovators and vehicle owners.',
    icon: Users,
    benefits: ['Clear accepted-material guidance', 'Drive-in scale process', 'Vehicle disposal options'],
  },
  {
    id: 'collectors',
    title: 'Collectors & Contractors',
    label: 'A dependable buyer',
    description: 'Fast unloading, market-based valuation and dependable settlement for independent collectors and recurring suppliers.',
    icon: Truck,
    benefits: ['Fast unloading', 'Transparent net weight', 'Support for recurring loads'],
  },
] as const;

const activeCustomerId = ref<(typeof customerTypes)[number]['id']>('industrial');
const activeCustomer = computed(() => customerTypes.find(customer => customer.id === activeCustomerId.value) ?? customerTypes[0]);
const activeMaterialId = ref(siteConfig.vehicleCategories[0].id);
const activeMaterial = computed(() => siteConfig.vehicleCategories.find(item => item.id === activeMaterialId.value) ?? siteConfig.vehicleCategories[0]);
const materialImageFailed = ref(false);
watch(activeMaterialId, () => { materialImageFailed.value = false; });
</script>

<template>
  <section id="customer-types" class="home-primary-section border-b border-[#0D2935]/10 bg-[#F7F8F4] px-4 py-16 sm:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="grid gap-6 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
        <div>
          <span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">Customer Types</span>
          <h2 class="mt-3 max-w-xl text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-5xl">Built around the way you supply metal.</h2>
        </div>
        <p class="max-w-2xl text-sm leading-7 text-[#51636B] lg:justify-self-end">Select your customer type to see the services, handling options and account relationship A&amp;A can provide from the Barrie yard.</p>
      </div>

      <div class="mt-9 grid gap-5 lg:grid-cols-[.72fr_1.28fr]">
        <div class="grid gap-2" role="tablist" aria-label="Choose a customer type" aria-orientation="vertical">
          <button
            v-for="(customer,index) in customerTypes"
            :id="`customer-tab-${customer.id}`"
            :key="customer.id"
            type="button"
            role="tab"
            :aria-selected="activeCustomerId === customer.id"
            aria-controls="customer-panel"
            :tabindex="activeCustomerId === customer.id ? 0 : -1"
            class="group grid min-h-[82px] w-full grid-cols-[44px_1fr_auto] items-center gap-4 rounded-2xl border px-4 text-left transition-[background-color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#759D16] focus-visible:ring-offset-2"
            :class="activeCustomerId === customer.id ? 'border-[#0D2935] bg-[#0D2935] text-white shadow-xl' : 'border-[#0D2935]/10 bg-white/90 text-[#0D2935] hover:border-[#759D16]/60'"
            @click="activeCustomerId=customer.id"
          >
            <span class="grid h-11 w-11 place-items-center rounded-xl" :class="activeCustomerId === customer.id ? 'bg-[#A7D52C] text-[#0D2935]' : 'bg-[#EDF2EE] text-[#759D16]'"><component :is="customer.icon" class="h-5 w-5" /></span>
            <span><strong class="block text-base">{{ customer.title }}</strong><small class="mt-1 block text-[10px] font-black uppercase tracking-[.14em] opacity-55">{{ customer.label }}</small></span>
            <span class="text-xs font-black opacity-30">0{{ index + 1 }}</span>
          </button>
        </div>

        <article
          id="customer-panel"
          role="tabpanel"
          :aria-labelledby="`customer-tab-${activeCustomer.id}`"
          class="shadcn-card flex min-h-[350px] flex-col overflow-hidden rounded-[28px] border border-[#0D2935]/10 bg-white/90 shadow-[0_24px_70px_rgba(13,41,53,.12)] backdrop-blur-md"
        >
          <header class="flex items-start justify-between gap-5 border-b border-[#0D2935]/10 p-6 sm:p-8">
            <div><span class="text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">Selected customer path</span><h3 class="mt-2 text-2xl font-black text-[#0D2935] sm:text-3xl">{{ activeCustomer.title }}</h3></div>
            <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#E5F0D0] text-[#759D16]"><component :is="activeCustomer.icon" class="h-6 w-6" /></span>
          </header>
          <div class="grid flex-1 gap-7 p-6 sm:grid-cols-[1.05fr_.95fr] sm:p-8">
            <p class="text-base leading-8 text-[#51636B]">{{ activeCustomer.description }}</p>
            <ul class="space-y-3">
              <li v-for="benefit in activeCustomer.benefits" :key="benefit" class="flex items-start text-sm font-bold text-[#26373E]"><Check class="mr-2 mt-0.5 h-4 w-4 shrink-0 text-[#759D16]" />{{ benefit }}</li>
            </ul>
          </div>
          <footer class="flex flex-col gap-3 border-t border-[#0D2935]/10 bg-[#F4F7F2] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span class="flex items-center text-xs font-bold text-[#51636B]"><ShieldCheck class="mr-2 h-4 w-4 text-[#759D16]" />Service confirmed for material, volume and location.</span>
            <button class="inline-flex h-11 items-center justify-center rounded-xl bg-[#A7D52C] px-5 text-xs font-black text-[#0D2935]" @click="emit('open-quote',activeCustomer.title)">DISCUSS THIS PROGRAM<ArrowRight class="ml-2 h-4 w-4" /></button>
          </footer>
        </article>
      </div>
    </div>
  </section>

  <section id="what-we-buy" class="home-primary-section border-b border-[#0D2935]/10 bg-white px-4 py-16 sm:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#759D16]">What We Buy</span><h2 class="mt-3 max-w-2xl text-3xl font-black tracking-[-.035em] text-[#0D2935] sm:text-5xl">Metal streams accepted at the Barrie yard.</h2></div>
        <button class="inline-flex h-11 items-center self-start rounded-xl border border-[#0D2935]/15 bg-white px-5 text-xs font-black text-[#0D2935] hover:border-[#759D16]" @click="router.push('/what-we-buy')">VIEW FULL MATERIAL GUIDE<ArrowRight class="ml-2 h-4 w-4 text-[#759D16]" /></button>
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
            class="shrink-0 rounded-xl px-4 py-3 text-xs font-black transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#759D16]"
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
          <img v-if="!materialImageFailed" :src="activeMaterial.image" :alt="activeMaterial.title" class="absolute inset-0 h-full w-full object-cover" @error="materialImageFailed=true" />
          <div v-else class="absolute inset-0 grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_72%_25%,rgba(49,94,61,.3),transparent_30%),linear-gradient(145deg,#303738,#181e1f)] text-white">
            <div class="absolute inset-0 opacity-20 [background-size:34px_34px] [background-image:linear-gradient(to_right,rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.16)_1px,transparent_1px)]" />
            <div class="relative text-center"><span class="mx-auto grid h-20 w-20 place-items-center rounded-[26px] border border-white/15 bg-white/10 backdrop-blur-md"><Building2 class="h-9 w-9 text-[#A7D52C]" /></span><strong class="mt-5 block text-2xl">{{ activeMaterial.title }}</strong><small class="mt-2 block text-[10px] font-black uppercase tracking-[.2em] text-white/55">Barrie material intake</small></div>
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-[#0D2935]/75 via-transparent to-transparent" /><span class="absolute bottom-5 left-5 inline-flex items-center rounded-full bg-[#A7D52C] px-3 py-1.5 text-[10px] font-black text-[#0D2935]"><PackageCheck class="mr-1.5 h-3.5 w-3.5" />A&amp;A material stream</span>
        </div>
        <div class="flex flex-col">
          <header class="border-b border-[#0D2935]/10 p-6 sm:p-8"><span class="text-[10px] font-black uppercase tracking-[.16em] text-[#759D16]">{{ activeMaterial.subtitle }}</span><h3 class="mt-2 text-2xl font-black text-[#0D2935] sm:text-3xl">{{ activeMaterial.title }}</h3><p class="mt-4 leading-7 text-[#51636B]">{{ activeMaterial.description }}</p></header>
          <div class="grid flex-1 gap-6 p-6 sm:grid-cols-2 sm:p-8"><div><span class="text-[10px] font-black uppercase tracking-[.14em] text-[#687277]">Valuation basis</span><strong class="mt-2 block text-sm text-[#0D2935]">{{ activeMaterial.typicalWeight }}</strong></div><ul class="space-y-2"><li v-for="point in activeMaterial.bulletPoints" :key="point" class="flex text-sm font-bold text-[#334047]"><Check class="mr-2 mt-0.5 h-4 w-4 shrink-0 text-[#759D16]" />{{ point }}</li></ul></div>
          <footer class="flex flex-col gap-3 border-t border-[#0D2935]/10 bg-[#F4F7F2] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"><span class="flex items-center text-xs font-bold text-[#51636B]"><Recycle class="mr-2 h-4 w-4 text-[#759D16]" />Drop-off or arranged pickup</span><button class="inline-flex h-11 items-center justify-center rounded-xl bg-[#0D2935] px-5 text-xs font-black text-white" @click="emit('open-quote',activeMaterial.title)">ASK ABOUT THIS MATERIAL<ArrowRight class="ml-2 h-4 w-4 text-[#A7D52C]" /></button></footer>
        </div>
      </article>
    </div>
  </section>
</template>
