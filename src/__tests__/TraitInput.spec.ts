import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import { InputDots } from '@/components/InputDots'
import TraitInput from '@/components/TraitInput.vue'

describe('TraitInput', () => {
  it('renders label and InputDots', () => {
    const wrapper = mount(TraitInput, {
      props: { label: 'Intelligence', modelValue: 2 },
    })
    expect(wrapper.text()).toContain('Intelligence')
    expect(wrapper.findComponent(InputDots).exists()).toBe(true)
  })

  it('passes min and max to InputDots', () => {
    const wrapper = mount(TraitInput, {
      props: { label: 'Wits', modelValue: 1, min: 1, max: 5 },
    })
    const inputDots = wrapper.findComponent(InputDots)
    expect(inputDots.props('min')).toBe(1)
    expect(inputDots.props('max')).toBe(5)
  })

  it('uses default min 1 and max 5 when not provided', () => {
    const wrapper = mount(TraitInput, {
      props: { label: 'Resolve', modelValue: 3 },
    })
    const inputDots = wrapper.findComponent(InputDots)
    expect(inputDots.props('min')).toBe(1)
    expect(inputDots.props('max')).toBe(5)
  })

  it('emits update:modelValue when InputDots value changes', async () => {
    const wrapper = mount(TraitInput, {
      props: { label: 'Intelligence', modelValue: 2 },
    })
    const inputDots = wrapper.findComponent(InputDots)
    await inputDots.vm.$emit('update:modelValue', 4)
    expect(wrapper.emitted('update:modelValue')).toEqual([[4]])
  })
})
