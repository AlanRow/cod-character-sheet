import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import { InputDots } from '@/components/InputDots'

describe('InputDots', () => {
  it('renders exactly max dots (e.g. min=0 max=5 → 5 dots)', () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 0, min: 0, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    expect(buttons).toHaveLength(5)
  })

  it('renders max dots when min > 0 (e.g. min=2 max=5 → 5 dots)', () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 2, min: 2, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    expect(buttons).toHaveLength(5)
  })

  it('has radiogroup role and passes aria-label', () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 0, min: 0, max: 3, ariaLabel: 'Score' },
    })
    const group = wrapper.find('[role="radiogroup"]')
    expect(group.exists()).toBe(true)
    expect(group.attributes('aria-label')).toBe('Score')
  })

  it('marks first N buttons as checked when model value is N', () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 3, min: 0, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    expect(buttons[0]!.attributes('aria-checked')).toBe('true')
    expect(buttons[1]!.attributes('aria-checked')).toBe('true')
    expect(buttons[2]!.attributes('aria-checked')).toBe('true')
    expect(buttons[3]!.attributes('aria-checked')).toBe('false')
    expect(buttons[4]!.attributes('aria-checked')).toBe('false')
  })

  it('clicking dot at index i sets value to i+1', async () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 0, min: 0, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    await buttons[3]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[4]])
  })

  it('user cannot select less than min (clicking dot 0 with min=2 keeps value at min)', async () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 2, min: 2, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    await buttons[0]!.trigger('click')
    expect(buttons[0]!.attributes('aria-checked')).toBe('true')
    expect(buttons[1]!.attributes('aria-checked')).toBe('true')
    expect(buttons[2]!.attributes('aria-checked')).toBe('false')
  })

  it('sets tabindex=0 on the dot at index (value - 1), or first when value is 0', () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 3, min: 0, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    expect(buttons[2]!.attributes('tabindex')).toBe('0')
    buttons.forEach((btn, i) => {
      if (i !== 2) expect(btn.attributes('tabindex')).toBe('-1')
    })
  })

  it('has aria-posinset and aria-setsize on each radio', () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 0, min: 0, max: 4 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    expect(buttons).toHaveLength(4)
    expect(buttons[0]!.attributes('aria-posinset')).toBe('1')
    expect(buttons[0]!.attributes('aria-setsize')).toBe('4')
    expect(buttons[3]!.attributes('aria-posinset')).toBe('4')
    expect(buttons[3]!.attributes('aria-setsize')).toBe('4')
  })

  it('ArrowRight increases value', async () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 1, min: 0, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    await buttons[1]!.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
  })

  it('ArrowLeft decreases value', async () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 2, min: 0, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    await buttons[2]!.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])
  })

  it('ArrowLeft from first dot does not go below min', async () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 2, min: 2, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    await buttons[0]!.trigger('keydown', { key: 'ArrowLeft' })
    expect(buttons[0]!.attributes('aria-checked')).toBe('true')
    expect(buttons[1]!.attributes('aria-checked')).toBe('true')
    expect(buttons[2]!.attributes('aria-checked')).toBe('false')
  })

  it('ArrowUp decreases value', async () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 2, min: 0, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    await buttons[2]!.trigger('keydown', { key: 'ArrowUp' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])
  })

  it('ArrowDown increases value', async () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 1, min: 0, max: 5 },
    })
    const buttons = wrapper.findAll('button[role="radio"]')
    await buttons[1]!.trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
  })

  it('renders reset (cross) button when min is 0', () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 2, min: 0, max: 5 },
    })
    const reset = wrapper.find('.input-dots__reset')
    expect(reset.exists()).toBe(true)
    expect(reset.attributes('aria-label')).toBe('Set to zero')
  })

  it('does not render reset button when min > 0', () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 2, min: 2, max: 5 },
    })
    const reset = wrapper.find('.input-dots__reset')
    expect(reset.exists()).toBe(false)
  })

  it('clicking reset button sets value to 0', async () => {
    const wrapper = mount(InputDots, {
      props: { modelValue: 3, min: 0, max: 5 },
    })
    const reset = wrapper.find('.input-dots__reset')
    await reset.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[0]])
  })
})
