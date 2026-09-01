<script setup lang="ts">
import { useRoute } from 'vue-router';
import SiteHeader from './components/layout/SiteHeader.vue';
import SiteFooter from './components/layout/SiteFooter.vue';
import SiteMotion from './components/motion/SiteMotion.vue';

const route = useRoute();
</script>

<template>
  <div id="site-cursor" class="site-cursor" aria-hidden="true" />
  <SiteMotion :key="route.fullPath" />
  <SiteHeader />
  <RouterView />
  <SiteFooter />
</template>
