<script setup lang="ts">
import { ref } from 'vue';
import { ArrowRight, Menu, Phone, X } from '@lucide/vue';
import { RouterLink } from 'vue-router';
import { navCta, navLinks, siteInfo } from '../../data/siteContent';
import SiteButton from '../ui/SiteButton.vue';

const mobileOpen = ref(false);
function closeMenu() { mobileOpen.value = false; }
</script>

<template>
  <header class="navbar">
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <nav class="nav" aria-label="Primary navigation">
      <RouterLink to="/" class="logo" aria-label="A&A Autowreckers & Metals home" @click="closeMenu">
        <img src="/brand/aa-icon.png" alt="" width="38" height="38" />
        <span class="logo-word">{{ siteInfo.shortName }}<em> {{ siteInfo.name.replace(`${siteInfo.shortName} `, '') }}</em></span>
      </RouterLink>
      <div class="navlinks">
        <RouterLink v-for="link in navLinks" :key="link.label" :to="link.href">{{ link.label }}</RouterLink>
      </div>
      <div class="nav-actions">
        <a :href="`tel:${siteInfo.contact.phoneRaw}`" class="nav-phone" :aria-label="`Call ${siteInfo.contact.phoneFormatted}`"><Phone :size="16" /><span>{{ siteInfo.contact.phoneFormatted }}</span></a>
        <SiteButton class="nav-cta" :href="navCta.href" variant="dark">{{ navCta.label }}<ArrowRight :size="15" aria-hidden="true" /></SiteButton>
        <button class="mobile-trigger" type="button" :aria-label="mobileOpen ? 'Close menu' : 'Open menu'" :aria-expanded="mobileOpen" aria-controls="mobile-navigation" @click="mobileOpen = !mobileOpen">
          <X v-if="mobileOpen" :size="22" aria-hidden="true" /><Menu v-else :size="22" aria-hidden="true" />
        </button>
      </div>
    </nav>
    <nav v-if="mobileOpen" id="mobile-navigation" class="mobile-navigation" aria-label="Mobile navigation">
      <RouterLink v-for="link in navLinks" :key="link.label" :to="link.href" @click="closeMenu">{{ link.label }}</RouterLink>
      <RouterLink :to="navCta.href" class="mobile-navigation-cta" @click="closeMenu">{{ navCta.label }}<ArrowRight :size="16" /></RouterLink>
      <a :href="`tel:${siteInfo.contact.phoneRaw}`" @click="closeMenu"><Phone :size="16" />{{ siteInfo.contact.phoneFormatted }}</a>
    </nav>
  </header>
</template>

<style scoped src="../../styles/layout/header.css" />
