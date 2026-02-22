<script setup lang="ts">
import { InputDots } from '@/components/InputDots'

defineProps<{
  label: string
  min?: number
  max?: number
}>()

const model = defineModel<number>({ required: true })
</script>

<template>
  <div class="trait-input">
    <label class="trait-input__label">{{ label }}</label>
    <InputDots
      v-model="model"
      :min="min ?? 1"
      :max="max ?? 5"
      :aria-label="label"
    />
  </div>
</template>

<style scoped>
.trait-input {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.trait-input__label {
  min-width: 7rem;
  font: inherit;
}
</style>
