<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { ArrowLeft, ArrowRight, Car, Check, CheckCircle2, Clock3, Mail, MapPin, Phone, ShieldCheck, Sparkles } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig';
import type { VehicleQuoteData } from '../types';

const props = defineProps<{ initialVehicle?: string; modal?: boolean }>();
const emit = defineEmits<{ success: [] }>();
const step = ref(1);
const errors = reactive<Record<string, string>>({});
const submitting = ref(false);
const submitted = ref(false);
const reference = ref('');
const estimatedRange = ref('$450 – $1,650+');

const form = reactive<VehicleQuoteData>({
  year: '2010', make: 'Honda', model: props.initialVehicle || 'Civic', condition: 'not-running',
  hasOwnership: true, hasCatalyticConverter: true, hasTires: true, cityOrPostal: 'Toronto',
  fullName: '', phone: '', email: '', contactPreference: 'phone', notes: '',
});

const makes = ['Honda','Toyota','Ford','Chevrolet','Hyundai','Nissan','Dodge / Chrysler','BMW','Volkswagen','Mazda','Subaru','GMC','Kia','Jeep','Mercedes-Benz','Audi','Other'];
const models = ['Civic','Corolla','Accord','Camry','Elantra','Grand Caravan','F-150','CR-V','RAV4'];
const cities = ['Toronto','North York','Scarborough','Etobicoke','Mississauga','Brampton','Vaughan','Markham','Richmond Hill','Oakville','Pickering','Ajax','Oshawa'];
const conditions = [
  ['running','Running & Drives','Starts with key, drivable'],
  ['not-running',"Not Running / Won't Start",'Dead battery, seized or no spark'],
  ['accident-damaged','Accident / Totalled','Collision or body write-off'],
  ['mechanical-issue','Engine / Transmission','Blown gasket or failed gearbox'],
] as const;
const years = computed(() => Array.from({ length: 37 }, (_, index) => String(2026 - index)));

function clearErrors() { Object.keys(errors).forEach((key) => delete errors[key]); }
function validate(current: number) {
  clearErrors();
  if (current === 1) {
    if (!form.year) errors.year = 'Select a vehicle year.';
    if (!form.make) errors.make = 'Select a vehicle make.';
    if (!form.model.trim()) errors.model = 'Enter the vehicle model.';
  }
  if (current === 3 && !form.cityOrPostal.trim()) errors.cityOrPostal = 'Enter a GTA city or postal code.';
  if (current === 4) {
    if (!form.fullName.trim()) errors.fullName = 'Enter your name.';
    if (form.phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a valid 10-digit phone number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email address.';
  }
  return Object.keys(errors).length === 0;
}
function calculate() {
  let min = 400; let max = 1200;
  if (Number(form.year) >= 2012) { min += 250; max += 850; }
  if (form.condition === 'running') { min += 200; max += 500; }
  if (form.hasCatalyticConverter) { min += 150; max += 350; }
  estimatedRange.value = `$${min} – $${max}+`;
}
function next() { if (validate(step.value)) { calculate(); step.value = Math.min(4, step.value + 1); } }
function previous() { clearErrors(); step.value = Math.max(1, step.value - 1); }
function submit() {
  if (!validate(4)) return;
  submitting.value = true;
  window.setTimeout(() => {
    submitting.value = false; submitted.value = true;
    reference.value = `AS-${Math.floor(100000 + Math.random() * 900000)}`;
    emit('success');
  }, 850);
}
</script>

<template>
  <div class="rounded-[22px] border border-[#0D2935]/15 bg-white p-5 text-[#0D2935] shadow-xl sm:p-7" :class="modal && 'mx-auto max-w-2xl'">
    <div v-if="submitted" class="py-5 text-center">
      <CheckCircle2 class="mx-auto mb-4 h-12 w-12 text-[#759D16]" />
      <span class="inline-flex items-center rounded-full border border-[#759D16]/20 bg-[#F7F8F4] px-3 py-1 text-xs font-bold"><ShieldCheck class="mr-1.5 h-3.5 w-3.5 text-[#759D16]" />Quote Request Confirmed</span>
      <h3 class="mt-4 text-2xl font-extrabold">Thank You{{ form.fullName ? `, ${form.fullName.split(' ')[0]}` : '' }}!</h3>
      <p class="mx-auto mt-2 max-w-md text-sm leading-6 text-[#687277]">We received the details for your {{ form.year }} {{ form.make }} {{ form.model }}. Dispatch will contact you shortly.</p>
      <div class="mx-auto mt-5 max-w-sm border-y border-[#0D2935]/[.07] py-4"><span class="text-[10px] uppercase tracking-wider text-[#687277]">Reference</span><strong class="mt-1 block text-lg text-[#759D16]">{{ reference }}</strong></div>
      <a :href="`tel:${siteConfig.contact.phoneRaw}`" class="mt-5 inline-flex items-center rounded-xl bg-[#A7D52C] px-5 py-3 text-sm font-black"><Phone class="mr-2 h-4 w-4" />Call Dispatch</a>
    </div>

    <form v-else @submit.prevent="submit">
      <div class="mb-5 flex items-center justify-between border-b border-[#0D2935]/10 pb-4">
        <div class="flex items-center gap-3"><span class="text-xl font-black text-[#759D16]">0{{ step }}</span><div><div class="text-[10px] font-black uppercase tracking-[.15em] text-[#759D16]">{{ ['Vehicle details','Condition & parts','Pickup location','Contact details'][step-1] }}</div><div class="text-xs font-semibold text-[#687277]">Step {{ step }} of 4</div></div></div>
        <span class="hidden text-xs font-bold sm:block"><Sparkles class="mr-1 inline h-3.5 w-3.5 text-[#759D16]" />{{ estimatedRange }}</span>
      </div>

      <section v-if="step === 1">
        <h3 class="text-xl font-extrabold">What vehicle are you scrapping?</h3><p class="mt-1 text-sm text-[#687277]">All makes and conditions are accepted across the GTA.</p>
        <div class="mt-5 grid gap-4 sm:grid-cols-2">
          <label class="text-xs font-bold">Year *<select id="vehicle-year" v-model="form.year" class="mt-1.5 h-12 w-full rounded-xl border border-[#0D2935]/15 bg-white px-3 text-sm"><option v-for="year in years" :key="year">{{ year }}</option></select><span v-if="errors.year" class="mt-1 block text-[11px] text-red-600">{{ errors.year }}</span></label>
          <label class="text-xs font-bold">Make *<select id="vehicle-make" v-model="form.make" class="mt-1.5 h-12 w-full rounded-xl border border-[#0D2935]/15 bg-white px-3 text-sm"><option v-for="make in makes" :key="make">{{ make }}</option></select><span v-if="errors.make" class="mt-1 block text-[11px] text-red-600">{{ errors.make }}</span></label>
        </div>
        <label class="mt-4 block text-xs font-bold">Model / Trim *<input id="vehicle-model" v-model="form.model" class="mt-1.5 h-12 w-full rounded-xl border border-[#0D2935]/15 px-3 text-sm" placeholder="e.g. Civic, Corolla, F-150" /><span v-if="errors.model" class="mt-1 block text-[11px] text-red-600">{{ errors.model }}</span></label>
        <div class="mt-3 flex flex-wrap gap-1.5"><button v-for="model in models" :key="model" type="button" class="rounded-lg bg-[#EEF1EB] px-2.5 py-1.5 text-[11px] font-bold hover:bg-[#A7D52C]" @click="form.model=model">{{ model }}</button></div>
      </section>

      <section v-else-if="step === 2">
        <h3 class="text-xl font-extrabold">What is the vehicle condition?</h3><p class="mt-1 text-sm text-[#687277]">Accurate details help us lock in your offer.</p>
        <div class="mt-5 grid gap-2 sm:grid-cols-2"><button v-for="condition in conditions" :key="condition[0]" type="button" class="rounded-xl border p-3 text-left transition-colors" :class="form.condition === condition[0] ? 'border-[#A7D52C] bg-[#0D2935] text-white' : 'border-[#0D2935]/10 bg-[#F7F8F4]'" @click="form.condition=condition[0]"><strong class="block text-sm">{{ condition[1] }}</strong><span class="mt-1 block text-[11px] opacity-65">{{ condition[2] }}</span></button></div>
        <div class="mt-4 space-y-2 border-y border-[#0D2935]/[.07] py-4">
          <label class="flex cursor-pointer items-center gap-3 text-sm font-semibold"><input v-model="form.hasOwnership" type="checkbox" class="h-4 w-4 accent-[#759D16]" />Ontario ownership available</label>
          <label class="flex cursor-pointer items-center gap-3 text-sm font-semibold"><input v-model="form.hasCatalyticConverter" type="checkbox" class="h-4 w-4 accent-[#759D16]" />Original catalytic converter intact</label>
          <label class="flex cursor-pointer items-center gap-3 text-sm font-semibold"><input v-model="form.hasTires" type="checkbox" class="h-4 w-4 accent-[#759D16]" />All four wheels are installed</label>
        </div>
      </section>

      <section v-else-if="step === 3">
        <h3 class="text-xl font-extrabold">Where is the vehicle located?</h3><p class="mt-1 text-sm text-[#687277]">Towing is free throughout Toronto and the GTA.</p>
        <label class="mt-5 block text-xs font-bold">City or postal code *<div class="relative mt-1.5"><MapPin class="absolute left-3 top-3.5 h-5 w-5 text-[#759D16]" /><input id="vehicle-city-postal" v-model="form.cityOrPostal" class="h-12 w-full rounded-xl border border-[#0D2935]/15 pl-10 pr-3 text-sm" placeholder="Toronto or M4C" /></div><span v-if="errors.cityOrPostal" class="mt-1 block text-[11px] text-red-600">{{ errors.cityOrPostal }}</span></label>
        <div class="mt-4 flex flex-wrap gap-2"><button v-for="city in cities" :key="city" type="button" class="rounded-lg border border-[#0D2935]/10 px-3 py-2 text-xs font-bold hover:border-[#A7D52C] hover:bg-[#EEF1EB]" @click="form.cityOrPostal=city">{{ city }}</button></div>
        <div class="mt-5 flex items-center gap-3 border-t border-[#0D2935]/[.07] pt-4"><Clock3 class="h-6 w-6 shrink-0 text-[#759D16]" /><div><strong class="text-sm">Same-day pickup may be available</strong><p class="mt-0.5 text-xs text-[#687277]">Dispatch confirms your two-hour arrival window.</p></div></div>
      </section>

      <section v-else>
        <h3 class="text-xl font-extrabold">How should dispatch reach you?</h3><p class="mt-1 text-sm text-[#687277]">Your details are used only for this quote request.</p>
        <div class="mt-5 grid gap-4 sm:grid-cols-2">
          <label class="text-xs font-bold">Full name *<input id="contact-name" v-model="form.fullName" class="mt-1.5 h-12 w-full rounded-xl border border-[#0D2935]/15 px-3 text-sm" /><span v-if="errors.fullName" class="mt-1 block text-[11px] text-red-600">{{ errors.fullName }}</span></label>
          <label class="text-xs font-bold">Phone number *<input id="contact-phone" v-model="form.phone" inputmode="tel" class="mt-1.5 h-12 w-full rounded-xl border border-[#0D2935]/15 px-3 text-sm" placeholder="647-555-0123" /><span v-if="errors.phone" class="mt-1 block text-[11px] text-red-600">{{ errors.phone }}</span></label>
        </div>
        <label class="mt-4 block text-xs font-bold">Email (optional)<input id="contact-email" v-model="form.email" type="email" class="mt-1.5 h-12 w-full rounded-xl border border-[#0D2935]/15 px-3 text-sm" /><span v-if="errors.email" class="mt-1 block text-[11px] text-red-600">{{ errors.email }}</span></label>
        <div class="mt-4 grid grid-cols-3 gap-2"><button v-for="method in ['phone','text','email']" :key="method" type="button" class="rounded-xl border px-2 py-2.5 text-xs font-bold capitalize" :class="form.contactPreference === method ? 'border-[#A7D52C] bg-[#EEF1EB]' : 'border-[#0D2935]/10'" @click="form.contactPreference=method as VehicleQuoteData['contactPreference']">{{ method }}</button></div>
        <label class="mt-4 block text-xs font-bold">Notes (optional)<textarea id="quote-notes" v-model="form.notes" rows="2" class="mt-1.5 w-full rounded-xl border border-[#0D2935]/15 p-3 text-sm" /></label>
      </section>

      <div class="mt-6 flex items-center justify-between gap-3 border-t border-[#0D2935]/10 pt-4">
        <button v-if="step > 1" id="quote-prev-btn" type="button" class="flex h-11 items-center rounded-xl px-4 text-sm font-bold text-[#687277] hover:bg-[#EEF1EB]" @click="previous"><ArrowLeft class="mr-2 h-4 w-4" />Back</button><span v-else class="flex items-center text-[11px] font-bold text-[#687277]"><ShieldCheck class="mr-1.5 h-4 w-4 text-[#759D16]" />Free & No Obligation</span>
        <button v-if="step < 4" id="quote-next-btn" type="button" class="flex h-11 items-center rounded-xl bg-[#A7D52C] px-5 text-sm font-black hover:bg-[#B5E23D]" @click="next">Continue<ArrowRight class="ml-2 h-4 w-4" /></button>
        <button v-else id="quote-submit-btn" type="submit" class="flex h-11 items-center rounded-xl bg-[#A7D52C] px-5 text-sm font-black disabled:opacity-60" :disabled="submitting"><span v-if="submitting">Processing…</span><span v-else class="flex items-center"><Check class="mr-2 h-4 w-4" />Request My Quote</span></button>
      </div>
    </form>
  </div>
</template>
