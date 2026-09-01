<script setup lang="ts">
import { Clock3, Mail, MapPin, Phone } from '@lucide/vue';
import { siteInfo } from '../../data/siteContent';
import HeroQuoteForm from '../forms/HeroQuoteForm.vue';
</script>

<template>
  <section class="contact-details">
    <div class="container contact-grid">
      <div class="contact-copy">
        <div class="eyebrow">Contact A&A</div>
        <h2>Talk directly with the team handling your material.</h2>
        <p>For current prices, accepted grades, vehicle requirements, bins or pickup availability, contact the yard before you arrive.</p>
        <div class="contact-methods">
          <a :href="`tel:${siteInfo.contact.phoneRaw}`"><Phone :size="21" /><span><small>CALL THE YARD</small>{{ siteInfo.contact.phoneDisplay }}</span></a>
          <a :href="`mailto:${siteInfo.contact.email}`"><Mail :size="21" /><span><small>EMAIL</small>{{ siteInfo.contact.email }}</span></a>
          <a href="https://www.google.com/maps/search/?api=1&query=456+Tiffin+Street+Barrie+Ontario" target="_blank" rel="noreferrer"><MapPin :size="21" /><span><small>VISIT</small>{{ siteInfo.address.line1 }}, Barrie</span></a>
          <div><Clock3 :size="21" /><span><small>YARD HOURS</small>Mon–Fri 8–5 · Sat 8–1</span></div>
        </div>
      </div>
      <HeroQuoteForm />
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/contact-details.css" />
