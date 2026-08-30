<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { ArrowRight, MessageSquare, Phone } from '@lucide/vue';
import { animate, stagger } from 'motion';
import { siteConfig } from '../config/siteConfig';
defineEmits<{ 'open-quote': [] }>();

const bar = ref<HTMLElement>();
const visible = ref(false);
let heroObserver: IntersectionObserver | undefined;
let motionControls: Array<{ stop: () => void }> = [];

async function setVisible(next: boolean) {
  if (visible.value === next) return;

  if (!next && bar.value && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const control = animate(bar.value, {
      y: '140%',
      scale: 0.96,
      opacity: 0,
    }, { duration: 0.34, ease: 'easeIn' });
    motionControls.push(control);
    await control.finished;
    visible.value = false;
    return;
  }

  visible.value = next;
  if (!next || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  await nextTick();
  const actions = bar.value!.querySelectorAll('.mobile-island-action');
  motionControls.push(animate(bar.value!, {
    y: ['140%', '0%'], scale: [0.94, 1], opacity: [0, 1],
  }, { duration: 0.58, ease: [0.16, 1, 0.3, 1] }));
  motionControls.push(animate(actions, { y: [8, 0], opacity: [0, 1] }, {
    duration: 0.34, delay: stagger(0.055, { startDelay: 0.28 }), ease: [0.16, 1, 0.3, 1],
  }));
}

onMounted(() => {
  const hero = document.getElementById('hero');
  if (!hero) return;
  heroObserver = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0.04 });
  heroObserver.observe(hero);
});

onUnmounted(() => {
  heroObserver?.disconnect();
  motionControls.forEach((control) => control.stop());
  motionControls = [];
});
</script>

<template>
  <nav
    v-if="visible"
    ref="bar"
    class="mobile-island fixed left-3 right-3 z-40 mx-auto grid max-w-[430px] grid-cols-[.72fr_.72fr_1.35fr] gap-1 rounded-[22px] border border-white/15 bg-[#071a22]/90 p-1.5 shadow-[0_18px_50px_rgba(4,18,24,.34)] backdrop-blur-2xl md:hidden"
    aria-label="Quick actions"
  >
    <a
      :href="`tel:${siteConfig.contact.phoneRaw}`"
      class="mobile-island-action flex h-11 min-w-0 items-center justify-center rounded-2xl text-[11px] font-black text-white transition-colors hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7D52C]"
      aria-label="Call A&A Autowreckers & Metals"
    >
      <Phone class="mr-1.5 h-4 w-4 shrink-0 text-[#A7D52C]" aria-hidden="true" />
      <span>Call</span>
    </a>
    <a
      :href="`sms:${siteConfig.contact.phoneRaw}`"
      class="mobile-island-action flex h-11 min-w-0 items-center justify-center rounded-2xl text-[11px] font-black text-white transition-colors hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7D52C]"
      aria-label="Text A&A Autowreckers & Metals"
    >
      <MessageSquare class="mr-1.5 h-4 w-4 shrink-0 text-[#A7D52C]" aria-hidden="true" />
      <span>Text</span>
    </a>
    <button
      type="button"
      class="mobile-island-action flex h-11 min-w-0 cursor-pointer items-center justify-center rounded-2xl bg-[#A7D52C] px-2 text-[11px] font-black text-[#0D2935] shadow-[0_8px_22px_rgba(167,213,44,.22)] transition-colors hover:bg-[#b8e33b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      @click="$emit('open-quote')"
    >
      <span>Request Service</span>
      <ArrowRight class="ml-1.5 h-4 w-4 shrink-0" aria-hidden="true" />
    </button>
  </nav>
</template>

<style scoped>
.mobile-island {
  bottom: max(0.75rem, env(safe-area-inset-bottom));
  backdrop-filter: none !important;
  will-change: transform, opacity;
}

@media (max-width: 340px) {
  .mobile-island {
    left: 0.5rem;
    right: 0.5rem;
    gap: 0;
  }

  .mobile-island-action {
    font-size: 0.625rem;
  }
}
</style>
