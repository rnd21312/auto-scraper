<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { ArrowRight, Plus } from '@lucide/vue';

export type ExpandingPanel = {
  key: string;
  title: string;
  desc: string;
  bullets: readonly string[];
  image: string;
};

const props = withDefaults(defineProps<{
  panels: readonly ExpandingPanel[];
  actionLabel?: string;
}>(), { actionLabel: 'Open' });

const emit = defineEmits<{ select: [key: string] }>();

/**
 * Desktop keeps the horizontal hover-to-expand row. Below 768px the same panels
 * stack vertically and open on tap, so touch users get an accordion instead of a
 * hover affordance they can never trigger.
 */
const isStacked = ref(false);
const openKey = ref(props.panels[0]?.key ?? '');
let query: MediaQueryList | undefined;

function syncLayout(event: MediaQueryList | MediaQueryListEvent) {
  isStacked.value = event.matches;
}

onMounted(() => {
  query = window.matchMedia('(max-width: 767px)');
  syncLayout(query);
  query.addEventListener('change', syncLayout);
});

onUnmounted(() => query?.removeEventListener('change', syncLayout));

/** A slow or blocked remote photo must never leave a washed-out, unreadable card. */
const FALLBACK_IMAGE = '/images/hero-tow-truck.webp';
const failed = ref<Record<string, boolean>>({});

function toggle(key: string) {
  if (!isStacked.value) {
    emit('select', key);
    return;
  }
  openKey.value = openKey.value === key ? '' : key;
}
</script>

<template>
  <div class="expanding-panels" :class="isStacked ? 'is-stacked' : 'is-row'">
    <article
      v-for="panel in panels"
      :key="panel.key"
      class="expanding-panel group"
      :class="isStacked && openKey === panel.key && 'is-open'"
      :aria-expanded="isStacked ? openKey === panel.key : undefined"
      :role="isStacked ? 'button' : 'link'"
      tabindex="0"
      :aria-label="`${actionLabel} ${panel.title}`"
      @click="toggle(panel.key)"
      @keydown.enter.prevent="toggle(panel.key)"
      @keydown.space.prevent="toggle(panel.key)"
    >
      <img :src="failed[panel.key] ? FALLBACK_IMAGE : panel.image" :alt="panel.title" class="expanding-panel-image" loading="lazy" @error="failed[panel.key] = true" />
      <div class="expanding-panel-scrim" />

      <span v-if="isStacked" class="expanding-panel-toggle" aria-hidden="true"><Plus class="h-4 w-4" /></span>

      <div class="expanding-panel-body">
        <h3 class="expanding-panel-title">{{ panel.title }}</h3>
        <p class="expanding-panel-desc">{{ panel.desc }}</p>
        <div class="expanding-panel-reveal">
          <div>
            <ul class="expanding-panel-list">
              <li v-for="bullet in panel.bullets" :key="bullet"><i />{{ bullet }}</li>
            </ul>
            <button type="button" class="expanding-panel-action" @click.stop="emit('select', panel.key)">
              {{ actionLabel }} <ArrowRight class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.expanding-panels { display: flex; gap: 12px; }
.is-row { flex-direction: row; height: 600px; }
.is-stacked { flex-direction: column; gap: 10px; }

.expanding-panel {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  border-radius: 26px;
  color: #fff;
  background: #1b2223;
  cursor: pointer;
  transition: flex-grow .55s cubic-bezier(.16, 1, .3, 1), flex-basis .55s cubic-bezier(.16, 1, .3, 1);
}
.expanding-panel:focus-visible { outline: 2px solid #cfd5d1; outline-offset: 3px; }
.is-row .expanding-panel:hover { flex-grow: 1.7; }

.is-stacked .expanding-panel { flex: none; height: 168px; transition: height .5s cubic-bezier(.16, 1, .3, 1); }
.is-stacked .expanding-panel.is-open { height: 440px; }

.expanding-panel-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .8s cubic-bezier(.16, 1, .3, 1);
}
.is-row .expanding-panel:hover .expanding-panel-image,
.is-stacked .expanding-panel.is-open .expanding-panel-image { transform: scale(1.06); }

.expanding-panel-scrim {
  position: absolute;
  z-index: 4;
  inset: 0;
  background: linear-gradient(180deg, rgba(20, 26, 27, .18) 0%, rgba(20, 26, 27, .5) 46%, rgba(14, 19, 20, .92) 100%);
}

.expanding-panel-toggle {
  position: absolute;
  z-index: 5;
  right: 18px;
  top: 16px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid rgba(255, 255, 255, .22);
  border-radius: 50%;
  background: rgba(255, 255, 255, .1);
  backdrop-filter: blur(6px);
  transition: transform .45s cubic-bezier(.16, 1, .3, 1), background .3s;
}
.expanding-panel.is-open .expanding-panel-toggle { transform: rotate(45deg); background: #315e3d; color: #fff; }

.expanding-panel-body {
  position: absolute;
  z-index: 5;
  inset-inline: 22px;
  bottom: 18px;
  display: flex;
  flex-direction: column;
}

/*
 * The title and summary stay welded to the bottom edge of the image; the extra detail
 * expands above them. `order` keeps the DOM in reading order while flipping the paint
 * order, so the heading is still announced first.
 */
.expanding-panel-title { order: 2; }
.expanding-panel-desc { order: 3; }
.expanding-panel-reveal { order: 1; }
.expanding-panel-title { font-size: clamp(2rem, 3.15vw, 3.2rem); font-weight: 900; line-height: .95; letter-spacing: -.035em; }

.expanding-panel-reveal {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows .5s cubic-bezier(.16, 1, .3, 1), opacity .35s ease;
}
.expanding-panel-reveal > * { min-height: 0; overflow: hidden; }
.expanding-panel-reveal > * > * { padding-bottom: 2px; }
.is-row .expanding-panel:hover .expanding-panel-reveal,
.is-stacked .expanding-panel.is-open .expanding-panel-reveal { grid-template-rows: 1fr; opacity: 1; }

.expanding-panel-desc {
  margin-top: 10px;
  max-width: 27rem;
  color: rgba(255, 255, 255, .74);
  font-size: clamp(1rem, 1.2vw, 1.18rem);
  line-height: 1.55;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* Expanded, the summary is free to run to its full length. */
.is-row .expanding-panel:hover .expanding-panel-desc,
.is-stacked .expanding-panel.is-open .expanding-panel-desc { -webkit-line-clamp: 5; }
.expanding-panel-list { display: grid; gap: 6px; }
.expanding-panel-list li { display: flex; align-items: center; gap: 8px; color: rgba(255, 255, 255, .86); font-size: 12px; font-weight: 700; }
.expanding-panel-list i { flex: none; width: 5px; height: 5px; border-radius: 50%; background: #a9b4ad; }

.expanding-panel-action {
  margin: 14px 0 16px;
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 12px;
  padding: 0 16px;
  color: #fff;
  background: #315e3d;
  font-size: 12px;
  font-weight: 900;
  transition: background .25s, transform .25s;
}
.expanding-panel-action:hover { background: #3a6b48; transform: translateY(-2px); }

@media (prefers-reduced-motion: reduce) {
  .expanding-panel, .expanding-panel-image, .expanding-panel-reveal, .expanding-panel-toggle { transition: none; }
}

@media (max-width: 767px) {
  .expanding-panel-title { font-size: clamp(2rem, 9vw, 2.65rem); }
  .expanding-panel-desc { font-size: 1rem; }
}
</style>
