<script setup lang="ts">
import { computed } from 'vue'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const DEFAULT_MAX = 5

const model = defineModel<number>({ default: 0 })

const props = withDefaults(
  defineProps<{
    max?: number
    ariaLabel?: string
    disabled?: boolean
    clearable?: boolean
  }>(),
  { max: DEFAULT_MAX, disabled: false, clearable: false },
)

const options = computed(() => {
  return Array.from({ length: props.max }, (_, i) => ({
    value: i + 1,
    isChecked: i < model.value,
  }))
})

function setValue(value: number) {
  if (props.disabled) return
  if (value < 0 || value > props.max) return
  if (value < 1 && !props.clearable) return

  model.value = value
}

function handleKeydown(event: KeyboardEvent): void {
  switch (event.key) {
    case 'ArrowLeft':
    case 'ArrowDown':
      setValue(model.value - 1)
      break
    case 'ArrowRight':
    case 'ArrowUp':
      setValue(model.value + 1)
      break
  }
}
</script>

<template>
  <div
    class="input-dots-wrapper"
    :class="{ 'input-dots-wrapper_disabled': disabled }"
    tabindex="0"
    data-qa="input-dots-wrapper"
    @keydown.prevent="handleKeydown"
  >
    <button
      v-if="clearable"
      type="button"
      class="input-dots__reset"
      :disabled="disabled"
      aria-label="Set to zero"
      :aria-disabled="disabled"
      data-qa="input-dots-reset"
      @click="setValue(0)"
    >
      <FontAwesomeIcon icon="fa-sold fa-xmark" aria-hidden="true" />
    </button>
    <div
      role="radiogroup"
      class="input-dots"
      :aria-label="ariaLabel ?? undefined"
      data-qa="input-dots"
    >
      <button
        v-for="opt in options"
        :key="opt.value"
        class="input-dots__button"
        :class="{ 'input-dots__button--checked': opt.isChecked }"
        type="button"
        tabindex="-1"
        role="radio"
        :disabled="disabled"
        :data-value="opt.value"
        :aria-checked="opt.isChecked"
        :aria-disabled="disabled"
        :data-qa="`input-dots-item`"
        @click="setValue(opt.value)"
      ></button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.input-dots-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;

  &_disabled {
    filter: grayscale(50%);
  }
}

.input-dots__reset {
  position: absolute;
  left: 0;
  transform: translateX(-100%);
  margin-right: 0.25rem;
  padding: 0.25rem;
  width: 1.25rem;
  height: 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-size: 1.25rem;
  line-height: 1;
  color: currentColor;
  opacity: 0.6;
  -webkit-tap-highlight-color: transparent;
}

.input-dots__reset:hover {
  opacity: 1;
}

.input-dots__reset:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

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
</style>
