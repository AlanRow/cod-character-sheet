import { describe, it, expect } from 'vitest'

import { clampValue } from '@/utils/clampValue'

describe('clampValue', () => {
  it('returns n when no options', () => {
    expect(clampValue(5, {})).toBe(5)
    expect(clampValue(-3, {})).toBe(-3)
    expect(clampValue(0, {})).toBe(0)
  })

  it('clamps to min when min is set', () => {
    expect(clampValue(2, { min: 0 })).toBe(2)
    expect(clampValue(-1, { min: 0 })).toBe(0)
    expect(clampValue(10, { min: 5 })).toBe(10)
    expect(clampValue(3, { min: 5 })).toBe(5)
  })

  it('clamps to max when max is set', () => {
    expect(clampValue(2, { max: 10 })).toBe(2)
    expect(clampValue(15, { max: 10 })).toBe(10)
    expect(clampValue(0, { max: 5 })).toBe(0)
  })

  it('clamps to both min and max when both set', () => {
    expect(clampValue(5, { min: 0, max: 10 })).toBe(5)
    expect(clampValue(-1, { min: 0, max: 10 })).toBe(0)
    expect(clampValue(11, { min: 0, max: 10 })).toBe(10)
    expect(clampValue(0, { min: 2, max: 8 })).toBe(2)
    expect(clampValue(10, { min: 2, max: 8 })).toBe(8)
  })

  it('handles min and max equal', () => {
    expect(clampValue(5, { min: 5, max: 5 })).toBe(5)
    expect(clampValue(3, { min: 5, max: 5 })).toBe(5)
    expect(clampValue(7, { min: 5, max: 5 })).toBe(5)
  })
})
