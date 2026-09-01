<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { ArrowRight, BookOpen, Clock3, X } from '@lucide/vue';
import { blogPosts, type BlogPost } from '../../data/siteContent';

const selectedPost = ref<BlogPost>();

function closeOnEscape(event: KeyboardEvent) { if (event.key === 'Escape') selectedPost.value = undefined; }
onMounted(() => document.addEventListener('keydown', closeOnEscape));
onUnmounted(() => document.removeEventListener('keydown', closeOnEscape));
</script>

<template>
  <section id="resources" class="blog-section">
    <div class="container"><div class="blog-heading"><div class="eyebrow">Insights & resources</div><h2>Scrap-Metal, Bin & Vehicle Resources</h2></div>
      <div class="blog-grid">
        <article v-for="post in blogPosts" :key="post.id" class="blog-card" tabindex="0" role="button" :aria-label="`Read ${post.title}`" @click="selectedPost = post" @keydown.enter="selectedPost = post">
          <div class="blog-image"><img :src="post.image" :alt="post.title" width="900" height="600" loading="lazy" /></div>
          <div class="blog-content"><div class="blog-category"><BookOpen :size="14" />{{ post.category }}</div><h3>{{ post.title }}</h3><p>{{ post.excerpt }}</p><div class="blog-meta"><span>{{ post.readTime }}</span><span>Read article <ArrowRight :size="16" /></span></div></div>
        </article>
      </div>
    </div>
  </section>

  <Teleport to="body"><div v-if="selectedPost" class="article-backdrop" role="presentation" @click.self="selectedPost = undefined"><article class="article-dialog" role="dialog" aria-modal="true" :aria-labelledby="`article-${selectedPost.id}`"><button class="article-close" type="button" aria-label="Close article" @click="selectedPost = undefined"><X :size="20" /></button><span class="blog-category">{{ selectedPost.category }}</span><h2 :id="`article-${selectedPost.id}`">{{ selectedPost.title }}</h2><div class="article-meta"><span><Clock3 :size="14" />{{ selectedPost.readTime }}</span><span>{{ selectedPost.date }}</span></div><img :src="selectedPost.image" :alt="selectedPost.title" width="900" height="600" /><p>{{ selectedPost.excerpt }}</p><div class="article-body"><p>This guide provides a practical overview for Ontario scrap suppliers. Final acceptance, grading and value depend on the material, condition, quantity and current market.</p><p>Contact the Barrie yard for a material-specific assessment.</p></div><a class="btn dark" href="/#hero" @click="selectedPost = undefined">ASK A&A ABOUT THIS <ArrowRight :size="16" /></a></article></div></Teleport>
</template>

<style scoped src="../../styles/sections/blog.css" />
