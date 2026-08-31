<script setup lang="ts">
import { ref, watch } from 'vue';

const props = withDefaults(defineProps<{ src: string; alt: string; variant?: number }>(), { variant: 0 });
const failed = ref(false);
watch(() => props.src, () => { failed.value = false; });
</script>

<template>
  <div class="smart-industrial-image" :class="`variant-${variant % 4}`">
    <img v-if="!failed" :src="src" :alt="alt" loading="lazy" @error="failed=true" />
    <div v-else class="industrial-fallback" role="img" :aria-label="alt">
      <svg viewBox="0 0 540 280" fill="none" aria-hidden="true">
        <defs><linearGradient :id="`fallback-metal-${variant}`" x1="80" y1="28" x2="430" y2="250"><stop stop-color="#F5F7F6" stop-opacity=".75"/><stop offset=".55" stop-color="#7F8A84" stop-opacity=".34"/><stop offset="1" stop-color="#315E3D" stop-opacity=".32"/></linearGradient></defs>
        <path d="M-20 232 120 82l82 70 74-115 105 113 73-56 108 138H-20Z" :fill="`url(#fallback-metal-${variant})`" />
        <g class="fallback-coil" stroke="#DDE3DF" stroke-opacity=".7"><circle cx="365" cy="124" r="62"/><circle cx="365" cy="124" r="43"/><circle cx="365" cy="124" r="24"/><circle cx="365" cy="124" r="6" fill="#315E3D" stroke="none"/></g>
        <path class="fallback-scan" d="M67 203h399" stroke="#91A397" stroke-width="2" stroke-dasharray="7 8" />
        <rect x="56" y="38" width="124" height="42" rx="12" fill="#202728" fill-opacity=".72" stroke="#fff" stroke-opacity=".14"/><circle cx="78" cy="59" r="5" fill="#91A397"/><path d="M92 54h62M92 64h39" stroke="#F1F3F2" stroke-opacity=".7" stroke-linecap="round"/>
      </svg>
      <span>Material stream · A&amp;A Barrie</span>
    </div>
  </div>
</template>

<style scoped>
.smart-industrial-image{position:relative;width:100%;height:100%;overflow:hidden;background:#202728}.smart-industrial-image img{width:100%;height:100%;object-fit:cover;filter:saturate(.62) contrast(1.07)}.industrial-fallback{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(circle at 70% 20%,rgba(145,163,151,.2),transparent 32%),linear-gradient(145deg,#202728,#2d3534 66%,#244b32)}.industrial-fallback:after{content:'';position:absolute;inset:0;background-size:28px 28px;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px)}.industrial-fallback svg{position:relative;z-index:1;width:100%;height:100%}.industrial-fallback span{position:absolute;z-index:2;right:16px;bottom:13px;color:rgba(255,255,255,.54);font-size:9px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.fallback-coil{transform-origin:365px 124px;animation:fallback-spin 18s linear infinite}.fallback-scan{animation:fallback-scan 4s ease-in-out infinite}.variant-1 .industrial-fallback{background:radial-gradient(circle at 30% 20%,rgba(226,230,228,.2),transparent 30%),linear-gradient(135deg,#244b32,#2f3935 60%,#202728)}.variant-2 .industrial-fallback{background:linear-gradient(155deg,#161c1d,#34413a 58%,#738078)}.variant-3 .industrial-fallback{background:radial-gradient(circle at 76% 28%,rgba(49,94,61,.38),transparent 26%),linear-gradient(135deg,#303738,#202728)}
@keyframes fallback-spin{to{transform:rotate(360deg)}}@keyframes fallback-scan{0%,100%{transform:translateY(-55px);opacity:.1}50%{transform:translateY(28px);opacity:.9}}@media(prefers-reduced-motion:reduce){.smart-industrial-image *{animation:none!important}}
</style>
