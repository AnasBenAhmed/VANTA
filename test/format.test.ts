import { describe, expect, it } from 'vitest'
import { money } from '~/utils/format'

describe('money()', () => {
  it('prefixes a dollar sign', () => {
    expect(money(0)).toBe('$0')
  })

  it('adds thousands separators', () => {
    expect(money(1890)).toBe('$1,890')
    expect(money(1234567)).toBe('$1,234,567')
  })

  it('rounds to whole dollars', () => {
    expect(money(99.99)).toBe('$100')
    expect(money(12.4)).toBe('$12')
  })
})
