import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import CodInputDots from '@/components/CodInputDots.vue'

describe('InputDots', () => {
  it('renders default dots', () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 1 },
    })
    const buttons = wrapper.findAll('[data-qa="input-dots-item"]')
    expect(buttons).toHaveLength(5)
  })

  it('renders exactly max dots', () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 1, max: 7 },
    })
    const buttons = wrapper.findAll('[data-qa="input-dots-item"]')
    expect(buttons).toHaveLength(7)
  })

  it('passes aria-label', () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 1, max: 5, ariaLabel: 'Score' },
    })
    const group = wrapper.find('[data-qa="input-dots"]')
    expect(group.exists()).toBe(true)
    expect(group.attributes('aria-label')).toBe('Score')
  })

  it('marks first N buttons as checked when model value is N', () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 3, max: 5 },
    })
    const buttons = wrapper.findAll('[data-qa="input-dots-item"]')
    expect(buttons[0]!.attributes('aria-checked')).toBe('true')
    expect(buttons[1]!.attributes('aria-checked')).toBe('true')
    expect(buttons[2]!.attributes('aria-checked')).toBe('true')
    expect(buttons[3]!.attributes('aria-checked')).toBe('false')
    expect(buttons[4]!.attributes('aria-checked')).toBe('false')
  })

  it('clicking dot at index i sets value to i+1', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 1, max: 5 },
    })
    const buttons = wrapper.findAll('[data-qa="input-dots-item"]')
    await buttons[3]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[4]])
  })

  it('ArrowRight increases value', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 1, max: 5 },
    })
    await wrapper.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
  })

  it('ArrowRight dont increase above max', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 5, max: 5 },
    })
    await wrapper.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.length ?? 0).toBe(0)
  })

  it('ArrowLeft decreases value', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 2, max: 5 },
    })
    await wrapper.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])
  })

  it('ArrowLeft dont decrese below 0 (with clerable)', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 0, max: 5, clearable: true },
    })
    await wrapper.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')?.length ?? 0).toBe(0)
  })

  it('ArrowLeft dont decrese below 1 (with not-clerable)', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 1, max: 5 },
    })
    await wrapper.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')?.length ?? 0).toBe(0)
  })

  it('ArrowDown decreases value', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 2, max: 5 },
    })
    await wrapper.trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])
  })

  it('ArrowUp increases value', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 1, max: 5 },
    })
    await wrapper.trigger('keydown', { key: 'ArrowUp' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
  })

  it('does not render reset button when clearable is not set', () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 2, max: 5 },
    })
    const reset = wrapper.find('[data-qa="input-dots-reset"]')
    expect(reset.exists()).toBe(false)
  })

  it('does not render reset button when clearable is false', () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 2, max: 5, clearable: false },
    })
    const reset = wrapper.find('[data-qa="input-dots-reset"]')
    expect(reset.exists()).toBe(false)
  })

  it('renders reset button when set clearable', () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 2, max: 5, clearable: true },
    })
    const reset = wrapper.find('[data-qa="input-dots-reset"]')
    expect(reset.exists()).toBe(true)
  })

  it('clicking reset button sets value to 0', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 3, max: 5, clearable: true },
    })
    const reset = wrapper.find('[data-qa="input-dots-reset"]')
    await reset.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[0]])
  })

  it('Buttons do nothing when input disabled', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 1, max: 5, disabled: true },
    })
    const buttons = wrapper.findAll('[data-qa="input-dots-item"]')
    await buttons[2]?.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.length ?? 0).toBe(0)

    expect(buttons[0]!.attributes('aria-checked')).toBe('true')
    expect(buttons[1]!.attributes('aria-checked')).toBe('false')
    expect(buttons[2]!.attributes('aria-checked')).toBe('false')
    expect(buttons[3]!.attributes('aria-checked')).toBe('false')
    expect(buttons[4]!.attributes('aria-checked')).toBe('false')
  })

  it('Arrows do nothing when input disabled', async () => {
    const wrapper = mount(CodInputDots, {
      props: { modelValue: 3, max: 5, disabled: true },
    })

    const buttons = wrapper.findAll('[data-qa="input-dots-item"]')

    for (const key of ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight']) {
      await wrapper.trigger('keydown', { key })
      expect(buttons[0]!.attributes('aria-checked')).toBe('true')
      expect(buttons[1]!.attributes('aria-checked')).toBe('true')
      expect(buttons[2]!.attributes('aria-checked')).toBe('true')
      expect(buttons[3]!.attributes('aria-checked')).toBe('false')
      expect(buttons[4]!.attributes('aria-checked')).toBe('false')
    }

    expect(wrapper.emitted('update:modelValue')?.length ?? 0).toBe(0)
  })
})
