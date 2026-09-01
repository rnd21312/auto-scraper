<script setup lang="ts">
import { ref } from 'vue';
import { faqItems } from '../../data/siteContent';
const openIndex = ref<number | null>(null);
</script>

<template>
  <section id="faq">
    <div class="container"><div class="section-head"><div><div class="eyebrow">FAQ</div><h2>Before you arrive.</h2></div><p>Quick answers for public sellers, businesses, dealers and vehicle owners.</p></div>
      <div class="faq">
        <article v-for="(item,index) in faqItems" :key="item.q" class="faq-item" :class="{ open: openIndex === index }">
          <h3><button class="faq-q" type="button" :aria-expanded="openIndex === index" :aria-controls="`faq-answer-${index}`" @click="openIndex = openIndex === index ? null : index"><span>{{ item.q }}</span><span aria-hidden="true">{{ openIndex === index ? '−' : '+' }}</span></button></h3>
          <div :id="`faq-answer-${index}`" class="faq-a"><div><p>{{ item.a }}</p></div></div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/faq.css" />

