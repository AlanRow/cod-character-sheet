import { describe, it, expect } from 'vitest'

import { reactive } from 'vue'
import { mount } from '@vue/test-utils'
import AttributesForm from '@/components/AttributesForm.vue'

function createAttributes() {
  return reactive({
    mental: { intelligence: 1, wits: 1, resolve: 1 },
    physical: { strength: 1, dexterity: 1, stamina: 1 },
    social: { presence: 1, manipulation: 1, composure: 1 },
  })
}

describe('AttributesForm', () => {
  it('renders three categories: Mental, Physical, Social', () => {
    const attributes = createAttributes()
    const wrapper = mount(AttributesForm, {
      props: { attributes },
    })
    expect(wrapper.text()).toContain('Mental')
    expect(wrapper.text()).toContain('Physical')
    expect(wrapper.text()).toContain('Social')
  })

  it('renders 9 TraitInputs (3 per category)', () => {
    const attributes = createAttributes()
    const wrapper = mount(AttributesForm, {
      props: { attributes },
    })
    const categories = wrapper.findAllComponents({ name: 'AttributesCategory' })
    expect(categories).toHaveLength(3)
    const traitInputs = wrapper.findAllComponents({ name: 'TraitInput' })
    expect(traitInputs).toHaveLength(9)
  })

  it('renders all attribute labels', () => {
    const attributes = createAttributes()
    const wrapper = mount(AttributesForm, {
      props: { attributes },
    })
    const labels = [
      'Intelligence', 'Wits', 'Resolve',
      'Strength', 'Dexterity', 'Stamina',
      'Presence', 'Manipulation', 'Composure',
    ]
    labels.forEach((label) => expect(wrapper.text()).toContain(label))
  })

  it('updates attributes when a trait value changes', async () => {
    const attributes = createAttributes()
    const wrapper = mount(AttributesForm, {
      props: { attributes },
    })
    const traitInputs = wrapper.findAllComponents({ name: 'TraitInput' })
    const intelligenceInput = traitInputs.find(
      (c) => c.props('label') === 'Intelligence',
    )
    await intelligenceInput!.vm.$emit('update:modelValue', 4)
    expect(attributes.mental.intelligence).toBe(4)
  })
})
