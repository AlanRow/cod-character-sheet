<script setup lang="ts">
import { computed } from 'vue'
import { useRange } from '@/composables/useRange'

import { clampValue } from '@/utils/clampValue'
import { useModel } from './useModel'

const DEFAULT_MAX = 5

const model = defineModel<number>({ default: 0 })

const props = withDefaults(
  defineProps<{
    min?: number
    max?: number
    ariaLabel?: string
  }>(),
  { min: 0, max: DEFAULT_MAX },
)

const { setValue, isChecked } = useModel({ model, min: () => props.min, max: props.max })

const optionsList = useRange(() => props.max)

/** Index of the dot that has tabindex=0 (last checked dot, or first when value is 0). */
const focusedIndex = computed(() => (model.value === 0 ? 0 : model.value - 1))

function handleKeydown(event: KeyboardEvent, _dotIndex: number, _index: number): void {
  switch (event.key) {
    case 'ArrowLeft':
    case 'ArrowUp':
      setValue(model.value - 1)
      break
    case 'ArrowRight':
    case 'ArrowDown':
      setValue(model.value + 1)
      break
  }
}
</script>

<template>
  <div role="radiogroup" :aria-label="ariaLabel ?? undefined" class="input-dots">
    <button
      v-for="(dotIndex, index) in optionsList"
      :key="dotIndex"
      type="button"
      role="radio"
      :aria-checked="isChecked(dotIndex)"
      :aria-posinset="index + 1"
      :aria-setsize="optionsList.length"
      :tabindex="focusedIndex === index ? 0 : -1"
      :class="['input-dots__button', { 'input-dots__button--checked': isChecked(dotIndex) }]"
      :data-value="dotIndex + 1"
      @click="setValue(dotIndex + 1)"
      @keydown.prevent="handleKeydown($event, dotIndex, index)"
    >
      <span class="input-dots__sr-only">{{ dotIndex + 1 }}</span>
    </button>
  </div>
</template>

<style scoped>
.input-dots {
  display: inline-flex;
  gap: 0.25rem;
  align-items: center;
}

.input-dots__button {
  margin: 0;
  padding: 0.375rem;
  width: 1.25rem;
  height: 1.25rem;
  border: 2px solid currentColor;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  font: inherit;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
}

.input-dots__button:hover {
  opacity: 0.9;
}

.input-dots__button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.input-dots__button--checked {
  background: currentColor;
}

.input-dots__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
