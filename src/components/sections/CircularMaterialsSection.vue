<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { loopNodes } from '../../data/siteContent';

const loop = ref<HTMLElement>();
const nodes = ref<HTMLElement>();
let media: ReturnType<typeof gsap.matchMedia> | undefined;

onMounted(() => {
  media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    if (!loop.value || !nodes.value) return;
    gsap.to(loop.value, { rotation: 360, duration: 50, repeat: -1, ease: 'none' });
    gsap.to(nodes.value.querySelectorAll('.loop-node'), { rotation: -360, duration: 50, repeat: -1, ease: 'none' });
  });
});

onUnmounted(() => media?.revert());
</script>

<template>
  <section id="circular-materials" class="circular-materials">
    <div class="container loop-wrap">
      <div class="circular-copy">
        <div class="eyebrow">Circular materials</div>
        <h2>The best material is the material we use again.</h2>
        <p>Old vehicles and scrap metal move through sorting and processing into reusable raw material streams.</p>
      </div>
      <div class="loop-stage">
        <div ref="loop" class="loop" aria-label="Circular recycling process">
          <div class="loop-center">RECYCLE<br />AGAIN</div>
          <div ref="nodes" class="loop-nodes">
            <span v-for="node in loopNodes" :key="node.cls" class="loop-node" :class="node.cls">{{ node.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/circular-materials.css" />
