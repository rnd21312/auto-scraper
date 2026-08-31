<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { ArrowRight, ChevronDown, Menu, Phone, PhoneCall, X } from '@lucide/vue';
import { animate, stagger } from 'motion';
import { useRoute, useRouter } from 'vue-router';
import { siteConfig } from '../config/siteConfig';

const emit = defineEmits<{ 'open-quote': [] }>();
const router = useRouter();
const route = useRoute();
const headerRoot = ref<HTMLElement>();
const mobilePanel = ref<HTMLElement>();
const isScrolled = ref(false);
const isPastHero = ref(false);
const mobileOpen = ref(false);
const areasOpen = ref(false);
const mobileAreasOpen = ref(false);
let motionControls: Array<{ stop: () => void }> = [];

const navItems = [
  ['/', 'Home'],
  ['/pricing', 'Pricing'],
  ['/services', 'Services'],
  ['/about', 'About'],
] as const;

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function goTo(path: string) {
  mobileOpen.value = false;
  areasOpen.value = false;
  router.push(path);
}

async function goToHomeSection(id: string) {
  mobileOpen.value = false;
  await router.push('/');
  await nextTick();
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' });
}

/**
 * Over the hero the bar is one transparent row. Once it sticks it splits into three
 * islands, and past the hero it swaps to the light treatment.
 *
 * The hero height is measured on mount, resize and route change so the scroll handler
 * only compares two numbers — no layout read on the scroll path.
 */
let heroThreshold = 0;

function measureHero() {
  const hero = document.getElementById('hero') ?? document.querySelector<HTMLElement>('main section');
  heroThreshold = (hero?.offsetHeight ?? window.innerHeight) * 0.72;
  handleScroll();
}

function handleScroll() {
  const y = window.scrollY;
  isScrolled.value = y > 12;
  isPastHero.value = y > heroThreshold;
}

async function openAreas() {
  areasOpen.value = true;
  if (reduceMotion()) return;
  await nextTick();
  const menu = headerRoot.value?.querySelector<HTMLElement>('.header-mega-menu');
  if (menu) motionControls.push(animate(menu, { opacity: [0, 1], y: [10, 0] }, { duration: 0.28, ease: [0.16, 1, 0.3, 1] }));
}

async function toggleMobile() {
  if (mobileOpen.value && mobilePanel.value && !reduceMotion()) {
    const control = animate(mobilePanel.value, { opacity: 0, y: -8 }, { duration: 0.18, ease: 'easeIn' });
    motionControls.push(control);
    await control.finished;
    mobileOpen.value = false;
    return;
  }
  mobileOpen.value = !mobileOpen.value;
  if (!mobileOpen.value || reduceMotion()) return;
  await nextTick();
  const items = mobilePanel.value!.querySelectorAll<HTMLElement>('.header-mobile-item');
  motionControls.push(animate(mobilePanel.value!, { opacity: [0, 1], y: [-10, 0] }, { duration: 0.3, ease: [0.16, 1, 0.3, 1] }));
  motionControls.push(animate(items, { opacity: [0, 1], y: [-6, 0] }, { duration: 0.24, delay: stagger(0.03, { startDelay: 0.08 }), ease: [0.16, 1, 0.3, 1] }));
}

onMounted(() => {
  measureHero();
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', measureHero, { passive: true });
  // A backgrounded tab receives no scroll events, so re-sync when it comes back.
  document.addEventListener('visibilitychange', measureHero);
});

// A new route swaps the hero, so the threshold has to be measured again.
watch(() => route.path, async () => {
  await nextTick();
  measureHero();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('resize', measureHero);
  document.removeEventListener('visibilitychange', measureHero);
  motionControls.forEach((control) => control.stop());
  motionControls = [];
});
</script>

<template>
  <header ref="headerRoot" class="as-header" :class="[isPastHero && 'is-light', isScrolled && 'is-scrolled']">
    <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-[#315E3D] focus:px-4 focus:py-2 focus:font-bold">Skip to main content</a>

    <div class="header-bar">
      <a href="/" class="header-brand" aria-label="A&A Autowreckers &amp; Metals — Home" @click.prevent="goTo('/')">
        <img class="header-mark" src="/brand/aa-icon.png" alt="" aria-hidden="true" />
        <span class="header-wordmark">A&amp;A <em>Metals</em></span>
      </a>

      <nav class="header-nav" aria-label="Primary navigation">
        <button v-for="([path,label]) in navItems" :key="path" class="header-nav-link" @click="goTo(path)">{{ label }}</button>
        <div class="header-areas" @mouseenter="openAreas" @mouseleave="areasOpen = false">
          <button id="nav-service-areas" class="header-nav-link" :aria-expanded="areasOpen" @click="goTo('/service-areas')">
            Areas <ChevronDown class="h-3.5 w-3.5 transition-transform" :class="areasOpen && 'rotate-180'" />
          </button>
          <div v-if="areasOpen" class="header-mega-menu">
            <div class="header-mega-head">
              <h3>Simcoe County coverage</h3>
              <p>Pickup, bins and vehicle service by arrangement from the Barrie yard.</p>
            </div>
            <div class="header-mega-grid">
              <div v-for="region in siteConfig.serviceRegions.slice(0,3)" :key="region.regionName">
                <h4>{{ region.regionName }}</h4>
                <button v-for="city in region.cities.slice(0,4)" :key="city.slug" @click="goTo('/service-areas')">{{ city.name }}</button>
              </div>
            </div>
          </div>
        </div>
        <button id="nav-contact" class="header-nav-link" @click="goTo('/contact')">Contact</button>
      </nav>

      <div class="header-actions">
        <a id="header-phone-link" :href="`tel:${siteConfig.contact.phoneRaw}`" class="header-phone" :aria-label="`Call ${siteConfig.contact.phoneFormatted}`">
          <PhoneCall class="h-4 w-4" />
          <span>{{ siteConfig.contact.phoneFormatted }}</span>
        </a>
        <button id="header-quote-cta" class="header-cta" @click="emit('open-quote')">
          Request service <ArrowRight class="h-4 w-4" />
        </button>
        <button
          id="mobile-menu-toggle-btn"
          class="header-menu-toggle"
          :aria-label="mobileOpen ? 'Close navigation menu' : 'Open navigation menu'"
          :aria-expanded="mobileOpen"
          @click="toggleMobile"
        ><X v-if="mobileOpen" class="h-5 w-5" /><Menu v-else class="h-5 w-5" /></button>
      </div>
    </div>

    <div v-if="mobileOpen" ref="mobilePanel" class="header-mobile-panel">
      <div class="header-mobile-item header-mobile-actions">
        <a :href="`tel:${siteConfig.contact.phoneRaw}`"><Phone class="h-4 w-4" />Call now</a>
        <button class="is-primary" @click="mobileOpen=false; emit('open-quote')">Request service</button>
      </div>
      <nav class="header-mobile-nav" aria-label="Mobile navigation">
        <button v-for="([path,label]) in navItems" :key="path" class="header-mobile-item" @click="goTo(path)">{{ label }}<ArrowRight class="h-3.5 w-3.5" /></button>
        <button class="header-mobile-item" @click="goToHomeSection('faq')">FAQ<ArrowRight class="h-3.5 w-3.5" /></button>
        <button class="header-mobile-item" @click="goTo('/contact')">Contact<ArrowRight class="h-3.5 w-3.5" /></button>
        <button class="header-mobile-item" @click="mobileAreasOpen = !mobileAreasOpen">Simcoe service areas<ChevronDown class="h-4 w-4" :class="mobileAreasOpen && 'rotate-180'" /></button>
        <div v-if="mobileAreasOpen" class="header-mobile-areas">
          <button v-for="region in siteConfig.serviceRegions" :key="region.regionName" @click="goTo('/service-areas')">{{ region.regionName }}</button>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.as-header {
  position: fixed;
  z-index: 50;
  inset-inline: 0;
  top: 0;
  --fg: #fff;
  --island-bg: rgba(20, 26, 27, .82);
  --island-border: rgba(255, 255, 255, .1);
  --island-shadow: 0 14px 38px rgba(0, 0, 0, .28);
}

.as-header.is-light {
  --fg: #202728;
  --island-bg: rgba(255, 255, 255, .9);
  --island-border: rgba(32, 39, 40, .08);
  --island-shadow: 0 14px 38px rgba(32, 39, 40, .14);
}

.header-bar {
  transform: none !important;
  max-width: 1280px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 auto;
  padding-inline: clamp(16px, 3vw, 32px);
  color: var(--fg);
}

/*
 * Over the hero the bar reads as one uncluttered row. Once it sticks, the three
 * groups detach into their own floating islands — brand, navigation, actions.
 */
.header-brand,
.header-nav,
.header-actions {
  border: 1px solid transparent;
  border-radius: 16px;
  background: transparent;
  transition: background-color .38s ease, border-color .38s ease, box-shadow .38s ease, padding .38s ease;
}

.as-header.is-scrolled .header-brand,
.as-header.is-scrolled .header-nav,
.as-header.is-scrolled .header-actions {
  border-color: var(--island-border);
  background: var(--island-bg);
  box-shadow: var(--island-shadow);
  backdrop-filter: blur(16px);
}

.as-header.is-scrolled .header-brand { padding: 7px 16px 7px 12px; }
.as-header.is-scrolled .header-nav { padding: 5px 8px; }
.as-header.is-scrolled .header-actions { padding: 5px; }

.header-brand { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 7px 4px; }
.header-mark { width: 34px; height: 34px; object-fit: contain; }
.header-wordmark { font-size: 19px; font-weight: 800; letter-spacing: -.04em; white-space: nowrap; }
.header-wordmark em { font-style: normal; color: #a9b4ad; }

.header-nav { display: none; align-items: center; gap: 2px; }

.header-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  color: var(--fg);
  font-size: 13px;
  font-weight: 700;
  opacity: .82;
  transition: opacity .2s, color .2s;
}
.header-nav-link:hover { opacity: 1; color: #315e3d; }

.header-areas { position: relative; }

.header-mega-menu {
  position: absolute;
  left: 50%;
  top: calc(100% + 14px);
  width: min(660px, 88vw);
  transform: translateX(-50%);
  border-radius: 20px;
  padding: 22px 24px 18px;
  color: #202728;
  background: #fff;
  box-shadow: 0 28px 70px rgba(20, 27, 25, .2);
}
.header-mega-head h3 { font-size: 15px; font-weight: 800; }
.header-mega-head p { margin-top: 5px; color: #606869; font-size: 12px; }
.header-mega-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px 24px; margin-top: 18px; }
.header-mega-grid h4 { margin-bottom: 6px; font-size: 12px; font-weight: 800; }
.header-mega-grid button { display: block; width: 100%; padding: 5px 0; color: #687277; font-size: 12px; text-align: left; }
.header-mega-grid button:hover { color: #315e3d; }

.header-actions { display: flex; align-items: center; gap: 6px; padding: 5px; }

.header-phone {
  display: none;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  color: var(--fg);
  font-size: 13px;
  font-weight: 800;
}
.header-phone svg { color: #a9b4ad; }

.header-cta {
  display: none;
  align-items: center;
  gap: 8px;
  height: 40px;
  border-radius: 12px;
  padding: 0 18px;
  color: #fff;
  background: #315e3d;
  font-size: 13px;
  font-weight: 800;
  transition: background .2s;
}
.header-cta:hover { background: #3a6b48; }

@media (prefers-reduced-motion: reduce) {
  .header-brand, .header-nav, .header-actions { transition: none; }
}

.header-menu-toggle { display: grid; place-items: center; width: 44px; height: 44px; color: var(--fg); }

.header-mobile-panel {
  margin: 0 12px 12px;
  border-radius: 18px;
  padding: 12px;
  color: #202728;
  background: #fff;
  box-shadow: 0 24px 60px rgba(20, 27, 25, .22);
}

.header-mobile-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.header-mobile-actions a,
.header-mobile-actions button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 46px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 800;
}
.header-mobile-actions a { color: #202728; background: #eef1ef; }
.header-mobile-actions a svg { color: #315e3d; }
.header-mobile-actions .is-primary { color: #fff; background: #315e3d; }

.header-mobile-nav { display: grid; margin-top: 6px; }
.header-mobile-nav .header-mobile-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 46px;
  padding-inline: 4px;
  color: #202728;
  font-size: 14px;
  font-weight: 700;
  text-align: left;
}
.header-mobile-nav .header-mobile-item + .header-mobile-item { border-top: 1px solid rgba(32, 39, 40, .07); }
.header-mobile-nav svg { color: #315e3d; }
.header-mobile-areas { display: grid; gap: 2px; padding: 6px 4px 2px; }
.header-mobile-areas button { padding: 8px 0; color: #687277; font-size: 13px; font-weight: 600; text-align: left; }

@media (min-width: 1024px) {
  .header-nav { display: flex; }
  .header-phone, .header-cta { display: inline-flex; }
  .header-menu-toggle { display: none; }
}
</style>
