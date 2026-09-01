<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { ArrowRight, CheckCircle2, Clock3, ShieldCheck } from '@lucide/vue';
import { quoteFormContent, quoteFormOptions } from '../../data/siteContent';

type QuoteStep = 1 | 2 | 3;

const step = ref<QuoteStep>(1);
const submitted = ref(false);
const quote = reactive({
  materialStream: '', serviceNeeded: '', details: '', timing: '', location: '', name: '', phone: '',
});

const stepReady = computed(() => {
  if (step.value === 1) return Boolean(quote.materialStream && quote.serviceNeeded && quote.details);
  if (step.value === 2) return Boolean(quote.timing && quote.location);
  return Boolean(quote.name && quote.phone);
});

function advanceQuote() {
  if (!stepReady.value) return;
  if (step.value < 3) step.value = (step.value + 1) as QuoteStep;
  else submitted.value = true;
}

function resetQuote() {
  step.value = 1;
  submitted.value = false;
  Object.assign(quote, { materialStream: '', serviceNeeded: '', details: '', timing: '', location: '', name: '', phone: '' });
}
</script>

<template>
  <div class="quote-card">
    <template v-if="!submitted">
      <div class="quote-heading">
        <div><span class="kicker">{{ quoteFormContent.kicker }}</span><h2>{{ quoteFormContent.title }}</h2></div>
        <span class="time-pill"><Clock3 :size="15" aria-hidden="true" /> {{ quoteFormContent.timeEstimate }}</span>
      </div>

      <div class="progress" :style="{ '--progress': `${(step - 1) * 50}%` }">
        <div class="progress-line" aria-hidden="true"><span /></div>
        <button
          v-for="number in 3" :key="number" type="button"
          :class="{ active: step >= number }"
          :disabled="number > step"
          :aria-label="`Go to quote step ${number}`"
          :aria-current="step === number ? 'step' : undefined"
          @click="number < step && (step = number as QuoteStep)"
        >{{ number }}</button>
      </div>

      <form @submit.prevent="advanceQuote">
        <div v-if="step === 1" class="form-step">
          <label>Material stream
            <select v-model="quote.materialStream" name="materialStream" autocomplete="off" required>
              <option value="">Choose material</option><option v-for="option in quoteFormOptions.materialStreams" :key="option">{{ option }}</option>
            </select>
          </label>
          <label>Service needed
            <select v-model="quote.serviceNeeded" name="serviceNeeded" autocomplete="off" required>
              <option value="">Choose service</option><option v-for="option in quoteFormOptions.services" :key="option">{{ option }}</option>
            </select>
          </label>
          <label class="full">Material or vehicle details
            <input v-model="quote.details" name="details" autocomplete="off" placeholder="Type, estimated volume or vehicle details…" required />
          </label>
        </div>
        <div v-else-if="step === 2" class="form-step">
          <label class="full">Timing
            <select v-model="quote.timing" name="timing" autocomplete="off" required>
              <option value="">Choose timing</option><option v-for="option in quoteFormOptions.timings" :key="option">{{ option }}</option>
            </select>
          </label>
          <label class="full">Service location
            <input v-model="quote.location" name="location" autocomplete="postal-code" placeholder="Barrie, Innisfil or postal code…" required />
          </label>
        </div>
        <div v-else class="form-step">
          <label class="full">Your name<input v-model="quote.name" name="name" autocomplete="name" placeholder="Full name…" required /></label>
          <label class="full">Phone number<input v-model="quote.phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(705) 000-0000" required /></label>
        </div>
        <button class="quote-submit" type="submit" :disabled="!stepReady">
          {{ step === 3 ? quoteFormContent.submitLabel : quoteFormContent.continueLabel }} <ArrowRight :size="18" aria-hidden="true" />
        </button>
      </form>
      <p class="secure-note"><ShieldCheck :size="15" aria-hidden="true" /> {{ quoteFormContent.secureNote }}</p>
    </template>
    <div v-else class="quote-success" aria-live="polite">
      <span><CheckCircle2 :size="34" aria-hidden="true" /></span><h2>{{ quoteFormContent.success.title }}</h2>
      <p>{{ quoteFormContent.success.description }}</p>
      <button class="text-button" type="button" @click="resetQuote">{{ quoteFormContent.success.resetCta }}</button>
    </div>
  </div>
</template>

<style scoped src="../../styles/components/quote-form.css" />
