import { clampValue } from '@/utils/clampValue'
import { toValue, type MaybeRefOrGetter, type ModelRef } from 'vue'

type ModelOptions = {
  model: ModelRef<number>
  min?: MaybeRefOrGetter<number>
  max?: MaybeRefOrGetter<number>
}

export function useModel(options: ModelOptions) {
  function isChecked(index: number): boolean {
    return index < options.model.value
  }

  function setValue(value: number): void {
    const min = toValue(options.min)
    const max = toValue(options.max)
    options.model.value = clampValue(value, { min, max })
  }

  return {
    isChecked,
    setValue,
  }
}
