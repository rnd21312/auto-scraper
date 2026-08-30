<script setup lang="ts">
import { ArrowRight, CheckCircle2, Clock3, Mail, MapPin, Phone, Recycle } from '@lucide/vue';
import { useRouter } from 'vue-router';
import { siteConfig } from '../config/siteConfig';
import IndustrialArtwork from './IndustrialArtwork.vue';

defineEmits<{ 'open-quote': [] }>();
const router = useRouter();
const serviceLinks = ['Public Scrap Drop-Off','Commercial Scrap Pickup','Industrial Scrap Pickup','Scrap-Metal Bins','Vehicle Pickup'];
const pageLinks = [['/pricing','Pricing'],['/what-we-buy','What We Buy'],['/who-we-serve','Who We Serve'],['/services','Services'],['/service-areas','Service Areas'],['/about','About A&A'],['/contact','Contact']];
function goTo(path: string) { router.push(path); }
</script>

<template>
  <footer class="site-footer living-footer text-white">
    <div class="footer-cta-wrap">
      <div class="footer-cta">
        <IndustrialArtwork compact />
        <div class="footer-cta-copy">
          <span class="footer-kicker"><i /> MATERIAL IN MOTION · BARRIE, ONTARIO</span>
          <h2>Have metal ready to move?</h2>
          <p>Tell the yard what you have. We’ll help confirm drop-off, pickup, bins or a recurring account.</p>
        </div>
        <div class="footer-cta-actions">
          <button class="footer-primary-action" @click="$emit('open-quote')">Request service <ArrowRight class="h-4 w-4" /></button>
          <a :href="`tel:${siteConfig.contact.phoneRaw}`"><Phone class="h-4 w-4" />{{ siteConfig.contact.phoneFormatted }}</a>
        </div>
      </div>
    </div>

    <div class="footer-status" aria-label="Yard capabilities">
      <div class="footer-status-inner">
        <span><i class="status-live" /> Barrie yard active</span>
        <span><strong>2×</strong> transparent scale weights</span>
        <span><strong>14–40 ft</strong> bin programs</span>
        <span><strong>1993</strong> established locally</span>
      </div>
    </div>

    <div class="footer-main">
      <div class="footer-grid-new">
        <div class="footer-brand-panel">
          <button class="footer-brand" aria-label="Go to A&A home" @click="goTo('/')">
            <span class="footer-logo-shell"><img src="/images/aa-auto-wreckers-logo.png" alt="" /></span>
            <span><strong>A&amp;A METALS</strong><small>Autowreckers &amp; Metals</small></span>
          </button>
          <p>Established Barrie recycling yard purchasing and processing scrap metal and qualifying end-of-life vehicles.</p>
          <div class="footer-badges"><span><Recycle class="h-4 w-4" /> Metal first</span><span><CheckCircle2 class="h-4 w-4" /> Physical yard</span></div>
        </div>

        <nav aria-label="Footer services"><h3>Move material</h3><button v-for="item in serviceLinks" :key="item" @click="$emit('open-quote')">{{ item }}<ArrowRight class="h-3.5 w-3.5" /></button></nav>
        <nav aria-label="Footer pages"><h3>Explore A&amp;A</h3><button v-for="item in pageLinks" :key="item[0]" @click="goTo(item[0])">{{ item[1] }}<ArrowRight class="h-3.5 w-3.5" /></button></nav>

        <div class="footer-contact-panel">
          <h3>Visit the Barrie yard</h3>
          <a href="https://www.google.com/maps/search/?api=1&query=456+Tiffin+Street+Barrie+Ontario" target="_blank" rel="noreferrer"><MapPin class="h-5 w-5" /><span><small>Yard address</small>456 Tiffin Street<br/>Barrie, Ontario</span></a>
          <a :href="`tel:${siteConfig.contact.phoneRaw}`"><Phone class="h-5 w-5" /><span><small>Direct phone</small>{{ siteConfig.contact.phoneFormatted }}</span></a>
          <a :href="`mailto:${siteConfig.contact.email}`"><Mail class="h-5 w-5" /><span><small>Email</small>{{ siteConfig.contact.email }}</span></a>
          <div class="footer-contact-row"><Clock3 class="h-5 w-5" /><span><small>Yard hours</small>{{ siteConfig.contact.hours }}</span></div>
        </div>
      </div>
      <div class="footer-bottom-new"><span>© 2026 A&amp;A Autowreckers &amp; Metals</span><span>Scrap metal · Commercial service · Vehicle recycling</span><span>Barrie &amp; Simcoe County</span></div>
    </div>
  </footer>
</template>
