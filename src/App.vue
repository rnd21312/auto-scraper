<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, inView, stagger } from 'motion';
import { ArrowRight, CheckCircle2, Clock3, Phone, ShieldCheck, Star } from '@lucide/vue';
import SiteHeader from './components/SiteHeader.vue';
import JourneyAurora from './components/JourneyAurora.vue';
import MainSections from './components/MainSections.vue';
import ReferenceGtaMap from './components/ReferenceGtaMap.vue';
import SocialProof from './components/SocialProof.vue';
import SiteFooter from './components/SiteFooter.vue';
import StickyMobileBar from './components/StickyMobileBar.vue';
import QuoteModal from './components/QuoteModal.vue';

const phoneLink = '+16476949575';
const quoteOpen = ref(false);
const selectedVehicle = ref<string>();
const quoteStep = ref(1);
const quoteSubmitted = ref(false);
const quote = ref({ year: '', make: '', model: '', condition: '', postal: '', name: '', phone: '' });
const journeyShell = ref<HTMLElement>();
let journeyViewCleanups: Array<() => void> = [];
let journeyMotionControls: Array<{ stop: () => void }> = [];
let heroContext: gsap.Context | undefined;

const stepReady = computed(() => quoteStep.value === 1
  ? Boolean(quote.value.year && quote.value.make && quote.value.model)
  : quoteStep.value === 2
    ? Boolean(quote.value.condition && quote.value.postal)
    : Boolean(quote.value.name && quote.value.phone));

function advanceQuote() {
  if (!stepReady.value) return;
  quoteStep.value < 3 ? quoteStep.value++ : quoteSubmitted.value = true;
}

function resetQuote() {
  quoteStep.value = 1;
  quoteSubmitted.value = false;
  quote.value = { year: '', make: '', model: '', condition: '', postal: '', name: '', phone: '' };
}

function openQuote(context?: string) {
  selectedVehicle.value = context;
  quoteOpen.value = true;
}

onMounted(async () => {
  await nextTick();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);
  heroContext = gsap.context(() => {
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .from('.hero .eyebrow', { x: -24, autoAlpha: 0, duration: .55 })
      .from('.hero-title i', { yPercent: 115, rotate: 2, duration: .9, stagger: .12 }, '-=.25')
      .from('.hero-copy > p, .hero-points span, .hero-actions > *, .rating-row', { y: 24, autoAlpha: 0, duration: .65, stagger: .07 }, '-=.5')
      .from('.quote-card', { x: 60, scale: .96, autoAlpha: 0, duration: .85 }, '-=.78')
      .from('.trust-grid > div', { y: 26, autoAlpha: 0, duration: .55, stagger: .08 }, '-=.32');
    gsap.to('.hero-photo', { yPercent: 7, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8 } });
    gsap.to('.quote-card', { y: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8 } });
  });

  const sections = journeyShell.value?.querySelectorAll<HTMLElement>(':scope > section');
  sections?.forEach((section) => {
    const items = section.querySelectorAll<HTMLElement>('h2, article, form, [data-journey-reveal]');
    if (!items.length) return;
    const cleanup = inView(section, () => {
      const control = animate(items, { opacity: [0.46, 1], y: [30, 0] }, {
        duration: .72, delay: stagger(.045), ease: [.16, 1, .3, 1],
      });
      journeyMotionControls.push(control);
      return () => {
        const exitControl = animate(items, { opacity: .72, y: -12 }, { duration: .3, ease: 'easeOut' });
        journeyMotionControls.push(exitControl);
      };
    }, { margin: '-12% 0px -18% 0px' });
    journeyViewCleanups.push(cleanup);
  });
});

onUnmounted(() => {
  heroContext?.revert();
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  journeyViewCleanups.forEach(cleanup => cleanup());
  journeyMotionControls.forEach(control => control.stop());
  journeyViewCleanups = [];
  journeyMotionControls = [];
});
</script>

<template>
  <div class="site-shell min-h-screen bg-[#F7F8F4] text-[#151A1D] selection:bg-[#A7D52C] selection:text-[#0D2935]">
    <SiteHeader @open-quote="openQuote()" />
    <main>
      <div class="current-hero-experience">
        <section id="hero" class="hero"><div class="hero-photo"></div><div class="container hero-grid">
          <div class="hero-copy"><div class="eyebrow light"><span></span> Toronto & GTA scrap car removal</div><h1 class="hero-title" aria-label="Get top cash for your unwanted car."><span><i>Get top cash for</i></span><span><i>your unwanted car.</i></span></h1><p>Tell us what you drive. We’ll give you a clear offer, arrange free towing, and pay when we pick it up.</p><div class="hero-points"><span><CheckCircle2 :size="18" /> No towing fees</span><span><CheckCircle2 :size="18" /> Same-day pickup</span><span><CheckCircle2 :size="18" /> Any condition</span></div><div class="hero-actions"><button class="button button-large" @click="openQuote()">Get my cash offer <ArrowRight :size="19" /></button><a class="button button-outline button-large" :href="`tel:${phoneLink}`"><Phone :size="19" /> Call now</a></div><div class="rating-row"><span class="google-rating-logo" aria-label="Google rating"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#4285F4" d="M21.56 12.23c0-.71-.06-1.39-.18-2.05H12v3.87h5.36a4.59 4.59 0 0 1-1.99 3.01v2.51h3.22c1.89-1.74 2.97-4.3 2.97-7.34Z"/><path fill="#34A853" d="M12 21.96c2.7 0 4.96-.89 6.61-2.41l-3.22-2.51c-.89.6-2.03.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H3.08v2.59A9.98 9.98 0 0 0 12 21.96Z"/><path fill="#FBBC05" d="M6.41 13.88A6.02 6.02 0 0 1 6.1 12c0-.65.11-1.28.31-1.88V7.53H3.08A9.98 9.98 0 0 0 2.02 12c0 1.61.39 3.13 1.06 4.47l3.33-2.59Z"/><path fill="#EA4335" d="M12 6c1.47 0 2.79.51 3.83 1.5l2.87-2.87A9.63 9.63 0 0 0 12 2.04a9.98 9.98 0 0 0-8.92 5.49l3.33 2.59C7.2 7.76 9.4 6 12 6Z"/></svg></span><strong>4.9</strong><span class="stars"><Star v-for="n in 5" :key="n" :size="16" fill="currentColor" /></span><span>1,320+ local reviews</span></div></div>
          <div class="quote-card">
            <div v-if="!quoteSubmitted"><div class="quote-heading"><div><span class="kicker">Instant quote</span><h2>What’s your car worth?</h2></div><span class="time-pill"><Clock3 :size="15" /> 30 sec</span></div><div class="progress" :style="{ '--progress': `${(quoteStep - 1) * 50}%` }"><div class="progress-line"><span></span></div><button v-for="n in 3" :key="n" type="button" :class="{ active: quoteStep >= n }" @click="n < quoteStep && (quoteStep = n)">{{ n }}</button></div>
              <form @submit.prevent="advanceQuote"><div v-if="quoteStep === 1" class="form-step"><label>Vehicle year<select v-model="quote.year"><option value="">Select year</option><option v-for="year in ['2025','2020','2015','2010','2005','2000 or older']" :key="year">{{ year }}</option></select></label><label>Vehicle make<select v-model="quote.make"><option value="">Select make</option><option v-for="make in ['Honda','Toyota','Ford','Chevrolet','Hyundai','Nissan','Other']" :key="make">{{ make }}</option></select></label><label class="full">Vehicle model<input v-model="quote.model" placeholder="e.g. Civic, F-150, RAV4" /></label></div><div v-else-if="quoteStep === 2" class="form-step"><label class="full">Vehicle condition<select v-model="quote.condition"><option value="">Select condition</option><option>Running</option><option>Not running</option><option>Accident damaged</option><option>Mechanical issue</option><option>Missing parts</option></select></label><label class="full">Pickup postal code<input v-model="quote.postal" placeholder="e.g. M5V 2T6" /></label></div><div v-else class="form-step"><label class="full">Your name<input v-model="quote.name" placeholder="Full name" /></label><label class="full">Phone number<input v-model="quote.phone" inputmode="tel" placeholder="(647) 000-0000" /></label></div><button class="button quote-submit" :disabled="!stepReady">{{ quoteStep === 3 ? 'Request my offer' : 'Continue' }} <ArrowRight :size="18" /></button></form><p class="secure-note"><ShieldCheck :size="15" /> Your information stays private.</p></div>
            <div v-else class="quote-success"><span><CheckCircle2 :size="34" /></span><h2>Your quote request is in.</h2><p>Our Toronto dispatch team will call or text shortly to confirm your vehicle details.</p><button class="text-button" @click="resetQuote">Request another quote</button></div>
          </div>
        </div></section>
        <section class="trust-rail" aria-label="Auto Scrappers service guarantees">
          <div class="container trust-grid">
            <div>
              <span class="feature-icon" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false"><defs><linearGradient id="gold1" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stop-color="#5E4520"/><stop offset=".5" stop-color="#B88A44"/><stop offset="1" stop-color="#8B6B2E"/></linearGradient><filter id="shadow1" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#5E4520" flood-opacity=".28"/></filter></defs><g filter="url(#shadow1)" stroke="url(#gold1)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 27L13.2 19.7C13.9 18.2 15.4 17.2 17.1 17.2H29.8C31.5 17.2 33 18.2 33.7 19.7L37 27"/><path d="M9 27.5H38.5V33.5C38.5 34.9 37.4 36 36 36H11.5C10.1 36 9 34.9 9 33.5V27.5Z"/><path d="M15 17.2L18 13.6H28.4L32.2 17.2"/><circle cx="15.5" cy="34.3" r="2"/><circle cx="32" cy="34.3" r="2"/><circle cx="35.5" cy="13" r="6.5"/><path d="M32.8 13.1L34.8 15L38.4 11.5"/></g></svg></span>
              <span class="trust-copy"><strong>10,000+</strong><span>vehicles removed</span></span>
            </div>
            <div>
              <span class="feature-icon" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false"><defs><linearGradient id="gold2" x1="7" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#5E4520"/><stop offset=".5" stop-color="#B88A44"/><stop offset="1" stop-color="#8B6B2E"/></linearGradient><filter id="shadow2" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#5E4520" flood-opacity=".28"/></filter></defs><g filter="url(#shadow2)" stroke="url(#gold2)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30V20H23V28H30.5L34 24.5H39.5V30"/><path d="M23 20V28"/><path d="M11 30H20"/><path d="M31 30H33.5"/><circle cx="15" cy="33.5" r="3"/><circle cx="35.5" cy="33.5" r="3"/><path d="M24 28L19.5 33.5H28.5"/><path d="M28.5 33.5H41"/><path d="M41 33.5L38.8 31.3"/><path d="M41 33.5L38.8 35.7"/><path d="M10 14H17"/><path d="M17 14L14.5 11.5"/><path d="M17 14L14.5 16.5"/></g></svg></span>
              <span class="trust-copy"><strong>100%</strong><span>free towing</span></span>
            </div>
            <div>
              <span class="feature-icon" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false"><defs><linearGradient id="gold3" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#5E4520"/><stop offset=".5" stop-color="#B88A44"/><stop offset="1" stop-color="#8B6B2E"/></linearGradient><filter id="shadow3" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#5E4520" flood-opacity=".28"/></filter></defs><g filter="url(#shadow3)" stroke="url(#gold3)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="12.5"/><path d="M24 17.5V24L29 27"/><path d="M32.5 13.5H38.5V19.5"/><path d="M38.5 13.5L33.5 18.5"/><path d="M9.5 23H14"/><path d="M7.5 27H15.5"/><path d="M10.5 31H14"/></g></svg></span>
              <span class="trust-copy"><strong>Same day</strong><span>pickup available</span></span>
            </div>
            <div>
              <span class="feature-icon" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false"><defs><linearGradient id="gold4" x1="7" y1="8" x2="41" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#5E4520"/><stop offset=".5" stop-color="#B88A44"/><stop offset="1" stop-color="#8B6B2E"/></linearGradient><filter id="shadow4" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#5E4520" flood-opacity=".28"/></filter></defs><g filter="url(#shadow4)" stroke="url(#gold4)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="14" width="31" height="21" rx="3"/><path d="M8.5 20.5C12 20.5 14.5 18 14.5 14M39.5 20.5C36 20.5 33.5 18 33.5 14M8.5 28.5C12 28.5 14.5 31 14.5 35M39.5 28.5C36 28.5 33.5 31 33.5 35"/><circle cx="24" cy="24.5" r="5"/><path d="M24 21.5V27.5M21.8 23H25.4C26.3 23 27 23.7 27 24.5C27 25.3 26.3 26 25.4 26H22"/></g></svg></span>
              <span class="trust-copy"><strong>Top cash</strong><span>for all conditions</span></span>
            </div>
          </div>
        </section>
      </div>

      <div ref="journeyShell" class="journey-shell relative isolate overflow-hidden">
        <JourneyAurora />
        <MainSections @open-quote="openQuote" />
        <ReferenceGtaMap @open-quote="openQuote" />
        <SocialProof @open-quote="openQuote()" />
      </div>
    </main>
    <SiteFooter @open-quote="openQuote()" />
    <StickyMobileBar @open-quote="openQuote()" />
    <QuoteModal :open="quoteOpen" :initial-vehicle="selectedVehicle" @close="quoteOpen = false" />
  </div>
</template>
