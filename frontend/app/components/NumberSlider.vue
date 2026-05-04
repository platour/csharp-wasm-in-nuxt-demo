<template>
    <div class="space-y-1">
        <USlider v-model="modelValue"
            :min="min"
            :max="max"
            :step="step"
            :disabled="disabled"
            class="w-full [&_span[role=slider]]:cursor-grab [&_span[role=slider]]:active:cursor-grabbing" />
        <div class="flex justify-between text-xs text-muted select-none">
            <span>{{ min.toLocaleString() }}</span>
            <span class="font-medium text-foreground">{{ modelValue.toLocaleString() }}</span>
            <span>{{ max.toLocaleString() }}</span>
        </div>
    </div>
</template>

<script setup lang="ts">
const modelValue = defineModel<number>({ required: true })

defineProps<{
    min: number
    max: number
    step: number
    disabled?: boolean
}>()
</script>
