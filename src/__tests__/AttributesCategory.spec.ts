import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import AttributesCategory from '@/components/AttributesCategory.vue'

const TRAITS = [
  { key: 'intelligence', label: 'Intelligence' },
  { key: 'wits', label: 'Wits' },
  { key: 'resolve', label: 'Resolve' },
]

describe('AttributesCategory', () => {
  it('renders title and three TraitInputs', () => {
    const category = { intelligence: 1, wits: 1, resolve: 1 }
    const wrapper = mount(AttributesCategory, {
      props: { title: 'Mental', category, traits: TRAITS },
    })
    expect(wrapper.text()).toContain('Mental')
    const traitInputs = wrapper.findAllComponents({ name: 'TraitInput' })
    expect(traitInputs).toHaveLength(3)
    expect(wrapper.text()).toContain('Intelligence')
    expect(wrapper.text()).toContain('Wits')
    expect(wrapper.text()).toContain('Resolve')
  })

  it('binds each TraitInput to category key', async () => {
    const category = { intelligence: 1, wits: 2, resolve: 3 }
    const wrapper = mount(AttributesCategory, {
      props: { title: 'Mental', category, traits: TRAITS },
    })
    const traitInputs = wrapper.findAllComponents({ name: 'TraitInput' })
    expect(traitInputs[0]!.props('modelValue')).toBe(1)
    expect(traitInputs[1]!.props('modelValue')).toBe(2)
    expect(traitInputs[2]!.props('modelValue')).toBe(3)

    await traitInputs[1]!.vm.$emit('update:modelValue', 4)
    expect(category.wits).toBe(4)
  })

  it('passes min and max to TraitInputs', () => {
    const category = { intelligence: 1, wits: 1, resolve: 1 }
    const wrapper = mount(AttributesCategory, {
      props: { title: 'Mental', category, traits: TRAITS, min: 1, max: 5 },
    })
    const traitInputs = wrapper.findAllComponents({ name: 'TraitInput' })
    traitInputs.forEach((t) => {
      expect(t.props('min')).toBe(1)
      expect(t.props('max')).toBe(5)
    })
  })
})
