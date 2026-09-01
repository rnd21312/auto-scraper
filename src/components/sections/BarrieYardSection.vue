<script setup lang="ts">
import { Mail, MapPin, Phone } from '@lucide/vue';
import { siteInfo } from '../../data/siteContent';
import SiteButton from '../ui/SiteButton.vue';

const mapUrl = 'https://www.google.com/maps?q=456+Tiffin+Street+Barrie+Ontario+L4N+9W8&output=embed';
</script>

<template>
  <section id="location" class="barrie-yard">
    <div class="container location-grid">
      <div class="location-copy">
        <div class="eyebrow">Barrie yard</div>
        <h2>Your local recycling yard.</h2>
        <p class="yard-address"><strong>{{ siteInfo.address.line1 }}<br />{{ siteInfo.address.line2 }}<br />{{ siteInfo.address.postalCode }}<br />{{ siteInfo.address.country }}</strong></p>
        <p>Located in Barrie's industrial area with convenient access from Highway 400.</p>
        <div class="location-actions">
          <SiteButton href="https://www.google.com/maps/dir/?api=1&destination=456+Tiffin+Street+Barrie+Ontario" variant="dark"><MapPin :size="16" />Directions ↗</SiteButton>
          <SiteButton :href="`tel:${siteInfo.contact.phoneRaw}`"><Phone :size="16" />Call ↗</SiteButton>
          <SiteButton :href="`mailto:${siteInfo.contact.email}`"><Mail :size="16" />Email ↗</SiteButton>
        </div>
      </div>
      <div class="map-embed">
        <iframe :src="mapUrl" title="A&A Barrie yard at 456 Tiffin Street" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" />
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/barrie-yard.css" />
