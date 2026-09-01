<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  href?: string;
  variant?: 'dark' | 'green' | 'outline' | 'light';
  type?: 'button' | 'submit';
  disabled?: boolean;
}>(), {
  variant: 'outline',
  type: 'button',
  disabled: false,
});

const classes = computed(() => ['btn', props.variant !== 'outline' && props.variant]);
</script>

<template>
  <a v-if="href" :href="href" :class="classes"><span class="btn-content"><slot /></span></a>
  <button v-else :type="type" :class="classes" :disabled="disabled"><span class="btn-content"><slot /></span></button>
</template>
