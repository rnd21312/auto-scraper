<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { X } from '@lucide/vue';
import QuoteForm from './QuoteForm.vue';

const props = defineProps<{ open: boolean; initialVehicle?: string }>();
const emit = defineEmits<{ close: [] }>();
function onKey(event: KeyboardEvent) { if (props.open && event.key === 'Escape') emit('close'); }
onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label="Get a free scrap car quote" @click.self="emit('close')">
        <div class="relative w-full max-w-2xl py-10">
          <button id="quote-modal-close-btn" class="absolute right-0 top-0 flex h-10 w-10 items-center justify-center text-[#0D2935] hover:text-[#759D16]" aria-label="Close quote dialog" @click="emit('close')"><X class="h-5 w-5" /></button>
          <QuoteForm :key="`${open}-${initialVehicle}`" :initial-vehicle="initialVehicle" modal />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,.modal-leave-active{transition:opacity .22s ease}.modal-enter-from,.modal-leave-to{opacity:0}
</style>
