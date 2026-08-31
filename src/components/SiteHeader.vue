<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { ArrowRight, ChevronDown, Clock3, MapPin, Menu, Phone, PhoneCall, Sparkles, X } from '@lucide/vue';
import { animate, stagger } from 'motion';
import { useRouter } from 'vue-router';
import { siteConfig } from '../config/siteConfig';

const emit = defineEmits<{ 'open-quote': [] }>();
const router = useRouter();
const headerRoot = ref<HTMLElement>();
const island = ref<HTMLElement>();
const mobilePanel = ref<HTMLElement>();
const isScrolled = ref(false);
const isPastHero = ref(false);
const isSeparated = ref(false);
const mobileOpen = ref(false);
const areasOpen = ref(false);
const mobileAreasOpen = ref(false);
let motionControls: Array<{ stop: () => void }> = [];
let morphControls: Array<{ stop: () => void }> = [];

const navItems = [
  ['/', 'Home'],
  ['/pricing', 'Pricing'],
  ['/services', 'Services'],
  ['/about', 'About'],
] as const;

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollTo(id: string) {
  mobileOpen.value = false;
  areasOpen.value = false;
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' });
}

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

function handleScroll() {
  if (window.scrollY <= 2) joinHeaderIslands();
  else if (window.scrollY > 6) separateHeaderIslands();

  const next = window.scrollY > 24;
  const hero = document.getElementById('hero');
  const nextPastHero = window.scrollY > (hero?.offsetHeight ?? window.innerHeight) * 0.72;
  if (nextPastHero !== isPastHero.value) {
    isPastHero.value = nextPastHero;
    if (!reduceMotion() && island.value) {
      const light = {
        '--header-bg': 'rgba(255, 255, 255, .94)',
        '--header-border': 'rgba(255, 255, 255, .78)',
        '--header-fg': '#252B2D',
        '--header-muted': '#606869',
        '--header-shadow': '0 18px 55px rgba(37, 43, 45, .18)',
      };
      const dark = {
        '--header-bg': 'rgba(24, 30, 31, .78)',
        '--header-border': 'rgba(255, 255, 255, .1)',
        '--header-fg': '#ffffff',
        '--header-muted': 'rgba(255, 255, 255, .48)',
        '--header-shadow': '0 18px 55px rgba(0, 0, 0, .12)',
      };
      motionControls.push(animate(island.value, nextPastHero ? light : dark, { duration: 0.58, ease: [0.16, 1, 0.3, 1] }));
    }
  }
  if (next !== isScrolled.value) {
    isScrolled.value = next;
    if (!reduceMotion() && island.value) {
      motionControls.push(animate(island.value, { y: next ? -3 : 0, scale: next ? 0.992 : 1 }, { duration: 0.42, ease: [0.16, 1, 0.3, 1] }));
    }
  }
}

function stopHeaderMorph() {
  morphControls.forEach((control) => control.stop());
  morphControls = [];
}

function clearHeaderMorphStyles(pieces: NodeListOf<HTMLElement>) {
  if (!island.value) return;
  ['background-color', 'border-color', 'box-shadow', 'border-radius'].forEach((property) => island.value!.style.removeProperty(property));
  pieces.forEach((piece) => {
    ['background-color', 'border-color', 'box-shadow', 'transform', 'filter'].forEach((property) => piece.style.removeProperty(property));
  });
}

function handleWheelIntent(event: WheelEvent) {
  if (event.deltaY > 0 && window.scrollY <= 8) separateHeaderIslands();
  window.setTimeout(handleScroll, 120);
}

function separateHeaderIslands() {
  if (!island.value || isSeparated.value) return;
  stopHeaderMorph();
  if (reduceMotion()) {
    isSeparated.value = true;
    return;
  }

  const pieces = island.value.querySelectorAll<HTMLElement>('.header-section-island');
  const styles = getComputedStyle(island.value);
  const pieceBackground = styles.getPropertyValue('--header-bg').trim();
  const pieceBorder = styles.getPropertyValue('--header-border').trim();
  const pieceShadow = styles.getPropertyValue('--header-shadow').trim();
  const transparentBackground = isPastHero.value ? 'rgba(255, 255, 255, 0)' : 'rgba(4, 18, 24, 0)';
  const transparentBorder = 'rgba(255, 255, 255, 0)';
  isSeparated.value = true;
  const islandControl = animate(island.value, {
    backgroundColor: [pieceBackground, transparentBackground],
    borderColor: [pieceBorder, transparentBorder],
    boxShadow: [pieceShadow, '0 0 0 rgba(0, 0, 0, 0)'],
    borderRadius: [22, 30],
  }, { duration: 0.68, ease: [0.65, 0, 0.35, 1] });
  motionControls.push(islandControl);
  const piecesControl = animate(pieces, {
    backgroundColor: [transparentBackground, pieceBackground],
    borderColor: ['rgba(255, 255, 255, 0)', pieceBorder],
    boxShadow: ['0 0 0 rgba(0, 0, 0, 0)', pieceShadow],
    scaleX: [1.035, 0.985, 1],
    scaleY: [0.92, 1.035, 1],
  }, { duration: 0.82, delay: stagger(0.06, { startDelay: 0.1 }), ease: [0.16, 1, 0.3, 1] });
  morphControls = [islandControl, piecesControl];
  motionControls.push(piecesControl);
  Promise.allSettled([islandControl.finished, piecesControl.finished]).then(() => {
    if (!isSeparated.value) return;
    clearHeaderMorphStyles(pieces);
  });
}

function joinHeaderIslands() {
  if (!island.value || !isSeparated.value) return;
  const pieces = island.value.querySelectorAll<HTMLElement>('.header-section-island');
  const styles = getComputedStyle(island.value);
  const pieceBackground = styles.getPropertyValue('--header-bg').trim();
  const pieceBorder = styles.getPropertyValue('--header-border').trim();
  const pieceShadow = styles.getPropertyValue('--header-shadow').trim();
  const transparentBackground = isPastHero.value ? 'rgba(255, 255, 255, 0)' : 'rgba(4, 18, 24, 0)';
  stopHeaderMorph();

  island.value.style.backgroundColor = transparentBackground;
  island.value.style.borderColor = 'rgba(255, 255, 255, 0)';
  island.value.style.boxShadow = '0 0 0 rgba(0, 0, 0, 0)';
  pieces.forEach((piece) => {
    piece.style.backgroundColor = pieceBackground;
    piece.style.borderColor = pieceBorder;
    piece.style.boxShadow = pieceShadow;
  });
  isSeparated.value = false;

  if (reduceMotion()) {
    clearHeaderMorphStyles(pieces);
    return;
  }

  const islandControl = animate(island.value, {
    backgroundColor: [transparentBackground, pieceBackground],
    borderColor: ['rgba(255, 255, 255, 0)', pieceBorder],
    boxShadow: ['0 0 0 rgba(0, 0, 0, 0)', pieceShadow],
    borderRadius: [30, 20],
  }, { duration: 0.7, ease: [0.65, 0, 0.35, 1] });
  const piecesControl = animate(pieces, {
    backgroundColor: [pieceBackground, transparentBackground],
    borderColor: [pieceBorder, 'rgba(255, 255, 255, 0)'],
    boxShadow: [pieceShadow, '0 0 0 rgba(0, 0, 0, 0)'],
    scaleX: [1, 1.025, 0.99, 1],
    scaleY: [1, 0.96, 1.025, 1],
  }, { duration: 0.76, delay: stagger(0.045), ease: [0.16, 1, 0.3, 1] });
  morphControls = [islandControl, piecesControl];
  motionControls.push(islandControl, piecesControl);
  Promise.allSettled([islandControl.finished, piecesControl.finished]).then(() => {
    if (isSeparated.value) return;
    clearHeaderMorphStyles(pieces);
  });
}

async function openAreas() {
  areasOpen.value = true;
  if (reduceMotion()) return;
  await nextTick();
  const menu = headerRoot.value?.querySelector<HTMLElement>('.header-mega-menu');
  if (menu) motionControls.push(animate(menu, { opacity: [0, 1], y: [12, 0], scale: [0.975, 1] }, { duration: 0.34, ease: [0.16, 1, 0.3, 1] }));
}

async function toggleMobile() {
  if (mobileOpen.value && mobilePanel.value && !reduceMotion()) {
    const control = animate(mobilePanel.value, { opacity: 0, y: -10, scale: 0.98 }, { duration: 0.2, ease: 'easeIn' });
    motionControls.push(control);
    await control.finished;
    mobileOpen.value = false;
    return;
  }
  mobileOpen.value = !mobileOpen.value;
  if (!mobileOpen.value || reduceMotion()) return;
  await nextTick();
  const items = mobilePanel.value!.querySelectorAll<HTMLElement>('.header-mobile-item');
  motionControls.push(animate(mobilePanel.value!, {
    opacity: [0, 1], y: [-14, 0], scale: [0.975, 1],
    clipPath: ['inset(0 0 100% 0 round 22px)', 'inset(0 0 0% 0 round 22px)'],
  }, { duration: 0.42, ease: [0.16, 1, 0.3, 1] }));
  motionControls.push(animate(items, { opacity: [0, 1], x: [-12, 0] }, { duration: 0.28, delay: stagger(0.035, { startDelay: 0.18 }), ease: [0.16, 1, 0.3, 1] }));
}

onMounted(() => {
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('wheel', handleWheelIntent, { passive: true });
  if (reduceMotion() || !headerRoot.value) return;
  const pieces = headerRoot.value.querySelectorAll<HTMLElement>('.header-section-island');
  const entrances = headerRoot.value.querySelectorAll<HTMLElement>('.header-entrance');
  motionControls.push(animate(island.value!, { y: [-30, 0], opacity: [0, 1], scale: [0.985, 1] }, { duration: 0.8, ease: [0.16, 1, 0.3, 1] }));
  motionControls.push(animate(pieces, { y: [-12, 0], opacity: [0, 1], scale: [0.96, 1] }, { duration: 0.5, delay: stagger(0.07, { startDelay: 0.3 }), ease: [0.16, 1, 0.3, 1] }));
  motionControls.push(animate(entrances, { y: [-6, 0], opacity: [0, 1] }, { duration: 0.34, delay: stagger(0.035, { startDelay: 0.48 }), ease: [0.16, 1, 0.3, 1] }));
  const phoneIcon = headerRoot.value.querySelector<HTMLElement>('.header-phone-icon');
  if (phoneIcon) motionControls.push(animate(phoneIcon, { scale: [1, 1.16, 1], rotate: [0, -12, 12, 0] }, { duration: 0.72, delay: 2.8, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }));
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('wheel', handleWheelIntent);
  stopHeaderMorph();
  motionControls.forEach((control) => control.stop());
  motionControls = [];
});
</script>

<template>
  <header ref="headerRoot" class="as-header pointer-events-none sticky top-0 z-50 w-full px-3 pt-2 sm:px-5 sm:pt-3">
    <a href="#main-content" class="sr-only focus:not-sr-only focus:pointer-events-auto focus:fixed focus:left-5 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-[#A7D52C] focus:px-4 focus:py-2 focus:font-bold">Skip to main content</a>
    <div
      ref="island"
      class="header-cluster site-container pointer-events-auto relative flex items-center justify-between gap-2 rounded-[22px] border backdrop-blur-xl transition-[height] duration-300 sm:gap-3"
      :class="[{ 'header-island--light': reduceMotion() && isPastHero, 'header-cluster--separated': isSeparated }, isScrolled ? 'h-[50px] sm:h-[56px]' : 'h-[52px] sm:h-[58px]']"
    >
        <a href="/" class="header-section-island header-logo-island group flex h-full min-w-0 items-center gap-1 rounded-[18px] border px-1.5 backdrop-blur-xl sm:gap-3 sm:rounded-[20px] sm:px-3.5" aria-label="A&A Autowreckers & Metals — Home" @click.prevent="goTo('/')">
          <div class="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden sm:h-12 sm:w-12">
            <img class="header-mark-image" src="/images/aa-auto-wreckers-logo.png" alt="" aria-hidden="true" />
          </div>
          <div class="min-w-0 leading-none">
            <div class="whitespace-nowrap"><span class="header-brand-primary text-[13px] font-black tracking-[-.045em] sm:text-[19px]">A&A</span><span class="ml-0.5 text-[13px] font-black tracking-[-.045em] text-[#A7D52C] sm:ml-1 sm:text-[19px]">METALS</span></div>
            <div class="header-muted mt-1.5 hidden items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[.16em] sm:flex"><span class="h-1.5 w-1.5 rounded-full bg-[#A7D52C]" />Barrie · Simcoe County</div>
          </div>
        </a>

        <nav class="header-section-island header-nav-shell hidden h-full items-center gap-0.5 rounded-[20px] border p-1 backdrop-blur-xl xl:flex" aria-label="Primary navigation">
          <button v-for="([path,label]) in navItems" :key="path" class="header-nav-link header-entrance cursor-pointer rounded-xl px-3 py-2.5 text-[13px] font-bold 2xl:px-4" @click="goTo(path)">{{ label }}</button>
          <div class="header-entrance relative" @mouseenter="openAreas" @mouseleave="areasOpen = false">
            <button id="nav-service-areas" class="header-nav-link flex cursor-pointer items-center rounded-xl px-3 py-2.5 text-[13px] font-bold 2xl:px-4" :aria-expanded="areasOpen" @click="goTo('/service-areas')">Areas <ChevronDown class="ml-1.5 h-3.5 w-3.5 transition-transform" :class="areasOpen && 'rotate-180'" /></button>
            <div v-if="areasOpen" class="header-mega-menu absolute left-1/2 top-full mt-4 w-[690px] -translate-x-1/2 overflow-hidden rounded-[24px] border border-white/80 bg-white/[.97] p-2 shadow-[0_28px_80px_rgba(13,41,53,.24)] backdrop-blur-2xl">
              <div class="flex items-center justify-between rounded-[18px] bg-[#0D2935] px-5 py-4 text-white">
                <div><div class="mb-1 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#A7D52C]"><MapPin class="h-3.5 w-3.5" /> Simcoe County Coverage</div><h3 class="text-base font-extrabold">Pickup, bins and vehicle service by arrangement</h3></div>
                <div class="rounded-xl border border-white/10 bg-white/[.07] px-3 py-2 text-xs font-bold text-[#A7D52C]"><Clock3 class="mr-1 inline h-3.5 w-3.5" /> Barrie yard</div>
              </div>
              <div class="grid grid-cols-3 gap-2 p-2">
                <div v-for="region in siteConfig.serviceRegions.slice(0,3)" :key="region.regionName" class="rounded-2xl border border-[#0D2935]/[.07] bg-[#F7F8F4]/75 p-3.5">
                  <h4 class="mb-2 text-xs font-extrabold">{{ region.regionName }}</h4>
                  <button v-for="city in region.cities.slice(0,4)" :key="city.slug" class="block w-full cursor-pointer rounded-lg px-2 py-1.5 text-left text-[11px] font-semibold text-[#687277] hover:bg-white hover:text-[#759D16]" @click="goTo('/service-areas')">{{ city.name }}</button>
                </div>
              </div>
            </div>
          </div>
          <button id="nav-contact" class="header-nav-link header-entrance cursor-pointer rounded-xl px-3 py-2.5 text-[13px] font-bold 2xl:px-4" @click="goTo('/contact')">Contact</button>
        </nav>

        <div class="header-section-island header-actions-island flex h-full shrink-0 items-center gap-1 rounded-[18px] border p-1 backdrop-blur-xl sm:gap-2 sm:rounded-[20px]">
          <a id="header-phone-link" :href="`tel:${siteConfig.contact.phoneRaw}`" class="header-phone-link header-entrance group flex h-10 items-center px-1 lg:h-11 lg:px-3.5" :aria-label="`Call ${siteConfig.contact.phoneFormatted}`">
            <span class="flex h-8 w-8 items-center justify-center text-[#A7D52C]"><PhoneCall class="header-phone-icon h-4 w-4" /></span>
            <span class="header-phone-copy ml-2.5 hidden text-left lg:block"><span class="header-muted block text-[9px] font-extrabold uppercase tracking-[.14em]">Call the yard</span><span class="mt-1 block text-[13px] font-black">{{ siteConfig.contact.phoneFormatted }}</span></span>
          </a>
          <button id="header-quote-cta" class="header-entrance group flex h-10 cursor-pointer items-center rounded-[12px] bg-[#A7D52C] px-2.5 text-[10px] font-black text-[#071A22] shadow-lg hover:bg-[#B5E23D] sm:h-11 sm:rounded-[14px] sm:px-4 sm:text-[12px] lg:h-11 lg:px-5" @click="emit('open-quote')"><Sparkles class="mr-1 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />REQUEST<span class="hidden sm:inline">&nbsp;SERVICE</span><ArrowRight class="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 sm:ml-2 sm:h-4 sm:w-4" /></button>
        </div>
        <button id="mobile-menu-toggle-btn" class="header-section-island header-menu-toggle flex h-full w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-[18px] border backdrop-blur-xl hover:text-[#A7D52C] sm:w-[58px] sm:rounded-[20px] xl:hidden" :aria-label="mobileOpen ? 'Close navigation menu' : 'Open navigation menu'" :aria-expanded="mobileOpen" @click="toggleMobile"><X v-if="mobileOpen" class="h-5 w-5" /><Menu v-else class="h-5 w-5" /></button>
    </div>

    <div v-if="mobileOpen" ref="mobilePanel" class="header-mobile-panel pointer-events-auto absolute left-3 right-3 top-full mt-2 max-h-[calc(100vh-92px)] overflow-y-auto rounded-[20px] border border-white/80 bg-white/[.98] p-2.5 shadow-[0_24px_70px_rgba(13,41,53,.25)] sm:left-5 sm:right-5 sm:rounded-[22px] sm:p-3 xl:hidden">
      <div class="header-mobile-item grid grid-cols-2 gap-2">
        <a :href="`tel:${siteConfig.contact.phoneRaw}`" class="flex min-h-11 items-center justify-center rounded-[13px] bg-[#0D2935] text-sm font-extrabold text-white"><Phone class="mr-2 h-4 w-4 text-[#A7D52C]" />Call now</a>
        <button class="flex min-h-11 items-center justify-center rounded-[13px] bg-[#A7D52C] text-sm font-black text-[#0D2935]" @click="mobileOpen=false; emit('open-quote')"><Sparkles class="mr-2 h-4 w-4" />Request service</button>
      </div>
      <nav class="mt-3 grid gap-1" aria-label="Mobile navigation">
        <button v-for="([path,label]) in navItems" :key="path" class="header-mobile-item flex min-h-11 items-center justify-between rounded-xl px-3.5 text-left text-sm font-bold hover:bg-[#EEF1EB]" @click="goTo(path)">{{ label }}<ArrowRight class="h-3.5 w-3.5 text-[#759D16]" /></button>
        <button class="header-mobile-item flex min-h-11 items-center justify-between rounded-xl px-3.5 text-left text-sm font-bold hover:bg-[#EEF1EB]" @click="goToHomeSection('faq')">FAQ<ArrowRight class="h-3.5 w-3.5 text-[#759D16]" /></button>
        <button class="header-mobile-item flex min-h-11 items-center justify-between rounded-xl px-3.5 text-left text-sm font-bold hover:bg-[#EEF1EB]" @click="goTo('/contact')">Contact<ArrowRight class="h-3.5 w-3.5 text-[#759D16]" /></button>
        <div class="header-mobile-item border-y border-[#0D2935]/10 py-1.5">
          <button class="flex min-h-11 w-full items-center justify-between rounded-xl px-3.5 text-sm font-bold hover:bg-[#EEF1EB]" @click="mobileAreasOpen = !mobileAreasOpen">Simcoe Service Areas<ChevronDown class="h-4 w-4 text-[#759D16]" :class="mobileAreasOpen && 'rotate-180'" /></button>
          <div v-if="mobileAreasOpen" class="grid gap-2 px-2 pb-2 sm:grid-cols-2"><button v-for="region in siteConfig.serviceRegions" :key="region.regionName" class="rounded-xl bg-[#F7F8F4] px-3 py-2.5 text-left text-xs font-bold" @click="goTo('/service-areas')"><MapPin class="mr-1 inline h-3.5 w-3.5 text-[#759D16]" />{{ region.regionName }}</button></div>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.as-header {
  position: fixed;
  inset-inline: 0;
  top: 0;
  background: transparent;
}

.header-cluster {
  --header-bg: rgba(4, 18, 24, .74);
  --header-border: rgba(255, 255, 255, .1);
  --header-fg: #fff;
  --header-muted: rgba(255, 255, 255, .48);
  --header-surface: rgba(255, 255, 255, .07);
  --header-surface-border: rgba(255, 255, 255, .11);
  --header-phone-bg: rgba(255, 255, 255, .08);
  --header-phone-border: rgba(255, 255, 255, .14);
  --header-shadow: 0 18px 55px rgba(0, 0, 0, .12);
  background-color: var(--header-bg);
  border-color: var(--header-border);
  box-shadow: var(--header-shadow);
  will-change: background-color, border-color, box-shadow;
  backdrop-filter: none !important;
}

.header-section-island {
  background-color: var(--header-bg);
  border-color: var(--header-border);
  box-shadow: var(--header-shadow);
  will-change: transform, opacity;
  backdrop-filter: none !important;
}

.header-cluster:not(.header-cluster--separated) > .header-section-island {
  background-color: transparent;
  border-color: transparent;
  box-shadow: none;
  backdrop-filter: none;
}

.header-cluster--separated {
  background-color: transparent;
  border-color: transparent;
  box-shadow: none;
  backdrop-filter: none;
}

.header-brand-primary, .header-nav-link, .header-phone-copy { color: var(--header-fg); }
.header-muted { color: var(--header-muted); }
.header-menu-toggle { color: var(--header-fg); }
.header-mark-image {
  position: absolute;
  left: 50%;
  top: 0;
  width: 76px;
  max-width: none;
  height: auto;
  transform: translateX(-50%);
  clip-path: inset(0 0 35% 0);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, .24));
}

@media (min-width: 640px) {
  .header-mark-image { width: 112px; }
}

@media (max-width: 1023px) {
  .header-actions-island { display: none; }
}
.header-phone-link { background-color: transparent; border-color: transparent; }
.header-nav-link { transition: color .2s ease, background-color .2s ease; }
.header-nav-link:hover { color: #A7D52C; background-color: rgba(167, 213, 44, .1); }

.header-island--light {
  --header-bg: rgba(255, 255, 255, .94);
  --header-border: rgba(255, 255, 255, .78);
  --header-fg: #0D2935;
  --header-muted: #687277;
  --header-surface: rgba(247, 248, 244, .78);
  --header-surface-border: rgba(13, 41, 53, .07);
  --header-phone-bg: #fff;
  --header-phone-border: rgba(13, 41, 53, .1);
  --header-shadow: 0 18px 55px rgba(13, 41, 53, .18);
}

@media (max-width: 374px) {
  .header-logo-island {
    padding-left: .4rem;
    padding-right: .55rem;
  }

  .header-logo-island > div:last-child {
    display: none;
  }

  .header-menu-toggle {
    width: 2.875rem;
  }
}
</style>
