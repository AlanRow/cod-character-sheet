import { computed, toValue, type MaybeRefOrGetter } from 'vue'

/**
 * Returns a computed array of length N.
 * By default returns [0, 1, ..., length - 1].
 * If itemConstructor is provided, returns array.map(itemConstructor).
 */
export function useRange<T = number>(
  length: MaybeRefOrGetter<number>,
  itemConstructor?: (index: number) => T,
) {
  const mapper = itemConstructor ?? ((i: number) => i as unknown as T)
  return computed(() => {
    const len = toValue(length)
    return Array.from({ length: len }, (_, i) => mapper(i))
  })
}
