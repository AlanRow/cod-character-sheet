import { describe, it, expect } from 'vitest'

import { ref } from 'vue'
import { useRange } from '@/composables/useRange'

describe('useRange', () => {
  it('returns [0..length-1] by default when length is a number', () => {
    const list = useRange(0)
    expect(list.value).toEqual([])

    const list3 = useRange(3)
    expect(list3.value).toEqual([0, 1, 2])

    const list5 = useRange(5)
    expect(list5.value).toEqual([0, 1, 2, 3, 4])
  })

  it('returns [0..length-1] when length is a ref', () => {
    const length = ref(4)
    const list = useRange(length)
    expect(list.value).toEqual([0, 1, 2, 3])

    length.value = 2
    expect(list.value).toEqual([0, 1])
  })

  it('returns [0..length-1] when length is a getter', () => {
    const list = useRange(() => 3)
    expect(list.value).toEqual([0, 1, 2])
  })

  it('uses itemConstructor when provided', () => {
    const list = useRange(3, (i) => i * 10)
    expect(list.value).toEqual([0, 10, 20])

    const listKeys = useRange(2, (i) => `item-${i}`)
    expect(listKeys.value).toEqual(['item-0', 'item-1'])
  })

  it('updates when ref length changes', () => {
    const length = ref(1)
    const list = useRange(length)
    expect(list.value).toEqual([0])

    length.value = 0
    expect(list.value).toEqual([])

    length.value = 4
    expect(list.value).toEqual([0, 1, 2, 3])
  })
})
