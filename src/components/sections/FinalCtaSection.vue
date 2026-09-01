<script setup lang="ts">
import { ArrowRight, Check, Phone } from '@lucide/vue';
import { siteInfo } from '../../data/siteContent';
</script>

<template>
  <section class="final-cta-preserved"><div class="container final-cta-content"><h2>Ready to Move Your Material?</h2><p>Drop off at the yard or request pickup, bins and recurring commercial service.</p><div class="final-cta-actions"><a href="/#hero" class="final-cta-primary">REQUEST SERVICE <ArrowRight :size="16" /></a><a :href="`tel:${siteInfo.contact.phoneRaw}`"><Phone :size="16" />Call {{ siteInfo.contact.phoneFormatted }}</a></div><div class="final-cta-points"><span v-for="item in ['Public Drop-Off','Pickup & Bins','Transparent Weighing']" :key="item"><Check :size="16" />{{ item }}</span></div></div></section>
</template>

<style scoped src="../../styles/sections/final-cta.css" />
