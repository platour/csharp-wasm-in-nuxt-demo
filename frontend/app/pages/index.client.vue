<template>
  <UContainer class="py-16 max-w-md">
    <UCard>
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="lucide:circle-dot"
            class="text-primary size-5" />
          <h1 class="text-lg font-semibold">Monte Carlo π Estimator</h1>
        </div>
        <p class="text-sm text-muted mt-1">
          Estimates π by sampling random points in a unit square using C# compiled to WebAssembly.
        </p>
      </template>

      <div class="space-y-5">
        <UFormField label="Sample count">
          <NumberSlider v-model="sampleCount"
            :min="SAMPLE_BOUNDS.min"
            :max="SAMPLE_BOUNDS.max"
            :step="SAMPLE_BOUNDS.step"
            :disabled="running" />
        </UFormField>

        <UButton v-if="!running"
          class="cursor-pointer"
          block
          @click="run">
          Estimate π
        </UButton>
        <UButton v-else
          class="cursor-pointer"
          block
          color="error"
          @click="stop">
          Stop
        </UButton>

        <div v-if="running"
          class="space-y-2">
          <div class="flex justify-between text-sm text-muted">
            <span>Progress</span>
            <span>{{ Math.round(progress) }}%</span>
          </div>
          <UProgress v-model="progress"
            :max="100" />
        </div>

        <UCard v-if="pi !== null"
          variant="subtle">
          <div class="text-center space-y-1">
            <p class="text-4xl font-mono font-bold text-primary">{{ pi.toFixed(6) }}</p>
            <p class="text-sm text-muted">
              Actual π = 3.141593 &nbsp;·&nbsp; Error: {{ Math.abs(pi - Math.PI).toFixed(6) }}
            </p>
          </div>
        </UCard>
      </div>
    </UCard>
  </UContainer>
</template>

<script setup lang="ts">
import NumberSlider from '~/components/NumberSlider.vue';


const SAMPLE_BOUNDS = {
  min: 100,
  max: 50_000_000,
  step: 1000
}

const sampleCount = ref(1_000_000);
const reportIntervalMs = ref(33);
const pi = ref<number | null>(null);
const running = ref(false);
const { estimatePi, progress } = await useMonteCarloPi();

async function run() {
  running.value = true;
  pi.value = null;
  pi.value = await estimatePi(sampleCount.value, reportIntervalMs.value);
  running.value = false;
}

function stop() {
  reloadNuxtApp();
}
</script>