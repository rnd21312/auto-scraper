<script setup lang="ts">
defineProps<{ compact?: boolean }>();
</script>

<template>
  <div class="industrial-artwork" :class="{ 'is-compact': compact }" aria-hidden="true">
    <svg viewBox="0 0 720 520" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="metal-face" x1="100" y1="52" x2="612" y2="474" gradientUnits="userSpaceOnUse">
          <stop stop-color="#F5F7F6" stop-opacity=".82" />
          <stop offset=".46" stop-color="#9CA6A1" stop-opacity=".34" />
          <stop offset="1" stop-color="#415047" stop-opacity=".08" />
        </linearGradient>
        <linearGradient id="forest-line" x1="76" y1="420" x2="640" y2="122" gradientUnits="userSpaceOnUse">
          <stop stop-color="#91A397" />
          <stop offset=".5" stop-color="#315E3D" />
          <stop offset="1" stop-color="#244B32" stop-opacity=".15" />
        </linearGradient>
        <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#07120C" flood-opacity=".24" />
        </filter>
        <filter id="green-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <path class="art-orbit orbit-a" d="M87 328C166 75 478 19 643 210" stroke="url(#forest-line)" stroke-width="1.2" stroke-dasharray="7 12" />
      <path class="art-orbit orbit-b" d="M70 373C248 493 519 485 659 286" stroke="#E4E8E6" stroke-opacity=".34" stroke-width="1" stroke-dasharray="4 14" />

      <g class="art-gear gear-large" filter="url(#soft-shadow)">
        <path d="M442 117l28 8 17-20 25 15-5 25 22 19-13 25 12 25-23 18 5 27-27 13-18-20-28 8-13-25-27-7 1-29-20-19 16-24-10-27 25-14 9-27 28 5 17-21 23 17-3 28Z" fill="url(#metal-face)" stroke="#E7ECE9" stroke-opacity=".48" />
        <circle cx="452" cy="177" r="78" fill="#202728" fill-opacity=".48" stroke="#DDE3DF" stroke-opacity=".45" />
        <circle cx="452" cy="177" r="39" stroke="#91A397" stroke-width="8" stroke-opacity=".74" />
        <circle cx="452" cy="177" r="12" fill="#315E3D" filter="url(#green-glow)" />
      </g>

      <g class="art-gear gear-small" opacity=".82">
        <path d="M555 292l19 7 14-13 17 11-3 19 15 13-8 17 8 18-16 12 3 20-19 8-12-14-20 5-8-18-19-5 2-20-14-13 10-17-6-19 18-9 7-19 19 4 12-15 17 12-2 19Z" fill="url(#metal-face)" stroke="#DDE3DF" stroke-opacity=".44" />
        <circle cx="558" cy="342" r="47" fill="#202728" fill-opacity=".5" stroke="#91A397" stroke-opacity=".45" />
        <circle cx="558" cy="342" r="17" fill="#315E3D" />
      </g>

      <g class="art-scale" filter="url(#soft-shadow)">
        <path d="M125 389h311l41 49H86l39-49Z" fill="#BCC4C0" fill-opacity=".24" stroke="#E5E9E7" stroke-opacity=".4" />
        <path d="M104 438h355v18H104z" fill="#202728" fill-opacity=".7" stroke="#89928D" />
        <path d="M143 374h249" stroke="#91A397" stroke-width="3" />
        <g class="art-load">
          <path d="M190 342l27-76 73-21 75 45 17 84H166l24-32Z" fill="url(#metal-face)" stroke="#E2E7E4" stroke-opacity=".4" />
          <path d="M208 318l49-44 62 25-39 52-72-33Z" fill="#315E3D" fill-opacity=".52" stroke="#91A397" />
          <path d="M285 251l30-36 34 59-64-23Z" fill="#D9DEDB" fill-opacity=".42" />
        </g>
      </g>

      <g class="art-scan">
        <path d="M116 237h285" stroke="#91A397" stroke-width="2" stroke-linecap="round" />
        <circle cx="116" cy="237" r="5" fill="#F1F3F2" />
        <circle cx="401" cy="237" r="5" fill="#315E3D" />
      </g>

      <g class="art-data" fill="#F1F3F2">
        <rect x="83" y="96" width="132" height="42" rx="12" fill="#202728" fill-opacity=".68" stroke="#FFFFFF" stroke-opacity=".16" />
        <circle cx="106" cy="117" r="5" fill="#91A397" />
        <rect x="121" y="111" width="69" height="5" rx="2.5" opacity=".75" />
        <rect x="121" y="121" width="47" height="3" rx="1.5" opacity=".3" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.industrial-artwork{position:absolute;z-index:2;right:max(1rem,calc((100vw - 80rem)/2));top:96px;width:min(48vw,650px);height:500px;overflow:hidden;pointer-events:none;opacity:.84;mix-blend-mode:screen}.industrial-artwork svg{width:100%;height:100%;overflow:visible}.art-orbit{transform-origin:center;animation:orbit-drift 14s linear infinite}.orbit-b{animation-duration:20s;animation-direction:reverse}.art-gear{transform-box:fill-box;transform-origin:center}.gear-large{animation:gear-turn 22s linear infinite}.gear-small{animation:gear-turn-reverse 15s linear infinite}.art-load{animation:load-breathe 4.8s cubic-bezier(.16,1,.3,1) infinite}.art-scan{animation:scan-line 3.6s ease-in-out infinite}.art-data{animation:data-float 5.2s ease-in-out infinite}.is-compact{top:auto;right:-12px;bottom:-46px;width:min(44vw,430px);height:310px;opacity:.58}
@keyframes gear-turn{to{transform:rotate(360deg)}}@keyframes gear-turn-reverse{to{transform:rotate(-360deg)}}@keyframes orbit-drift{to{stroke-dashoffset:-180}}@keyframes load-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}@keyframes scan-line{0%,100%{transform:translateY(-36px);opacity:.08}45%,55%{transform:translateY(92px);opacity:.9}}@keyframes data-float{0%,100%{transform:translate(0)}50%{transform:translate(8px,-9px)}}
@media(max-width:1050px){.industrial-artwork{right:-90px;width:58vw;opacity:.6}}@media(max-width:760px){.industrial-artwork{display:none}}@media(prefers-reduced-motion:reduce){.industrial-artwork *{animation:none!important}}
</style>
