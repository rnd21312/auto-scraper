<script setup lang="ts">
import { ArrowRight, CheckCircle2, Clock3, Mail, MapPin, Phone, Recycle } from '@lucide/vue';
import { RouterLink } from 'vue-router';
import { footerBadges, footerBottom, footerPageLinks, footerServiceLinks, siteInfo } from '../../data/siteContent';

const badgeIcons = { recycle: Recycle, check: CheckCircle2 };
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=456+Tiffin+Street+Barrie+Ontario+L4N+9W8';
</script>

<template>
  <footer id="contact" class="site-footer">
    <div class="footer-main">
      <div class="container footer-grid-new">
        <div class="footer-brand-panel">
          <RouterLink to="/" class="footer-brand" aria-label="Go to A&A home">
            <span class="footer-logo-shell"><img src="/brand/aa-icon.png" alt="" width="42" height="42" /></span>
            <span><strong>{{ siteInfo.name.toUpperCase() }}</strong><small>Autowreckers &amp; Metals</small></span>
          </RouterLink>
          <p>Established Barrie recycling yard purchasing and processing scrap metal and qualifying end-of-life vehicles.</p>
          <div class="footer-badges">
            <span v-for="badge in footerBadges" :key="badge.label"><component :is="badgeIcons[badge.icon]" :size="15" />{{ badge.label }}</span>
          </div>
        </div>

        <nav aria-label="Footer services">
          <h3>Move Material</h3>
          <RouterLink v-for="link in footerServiceLinks" :key="link.label" :to="link.href">{{ link.label }}<ArrowRight :size="14" /></RouterLink>
        </nav>

        <nav aria-label="Footer pages">
          <h3>Explore A&amp;A</h3>
          <RouterLink v-for="link in footerPageLinks" :key="link.label" :to="link.href">{{ link.label }}<ArrowRight :size="14" /></RouterLink>
        </nav>

        <div class="footer-contact-panel">
          <h3>Visit the Barrie Yard</h3>
          <a :href="mapUrl" target="_blank" rel="noreferrer"><MapPin :size="18" /><span><small>Yard address</small>{{ siteInfo.address.line1 }}<br />{{ siteInfo.address.line2 }}</span></a>
          <a :href="`tel:${siteInfo.contact.phoneRaw}`"><Phone :size="18" /><span><small>Direct phone</small>{{ siteInfo.contact.phoneFormatted }}</span></a>
          <a :href="`mailto:${siteInfo.contact.email}`"><Mail :size="18" /><span><small>Email</small>{{ siteInfo.contact.email }}</span></a>
          <div class="footer-contact-row"><Clock3 :size="18" /><span><small>Yard hours</small>{{ siteInfo.contact.hours }}</span></div>
        </div>
      </div>

      <div class="container footer-bottom-new"><span v-for="line in footerBottom.lines" :key="line">{{ line }}</span></div>
    </div>
  </footer>
</template>

<style scoped src="../../styles/layout/footer.css" />
