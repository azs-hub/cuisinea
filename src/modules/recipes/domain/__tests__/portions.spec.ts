import { describe, it, expect } from '@jest/globals'
import { formatQuantity, scaleQuantity } from '../portions'
import type { Unit } from '../schemas'

describe('scaleQuantity (R6, US-12)', () => {
  it('scales in proportion', () => {
    expect(scaleQuantity(200, 'g', 4, 6)).toBe(300)
  })

  it('leaves an ingredient to taste unchanged', () => {
    expect(scaleQuantity(null, null, 4, 6)).toBeNull()
  })

  it.each<[Unit | null, number, number]>([
    ['g', 100, 33],
    ['ml', 100, 33],
    ['kg', 1, 0.33],
    ['l', 1, 0.33],
    ['tsp', 1, 0.25],
    ['tbsp', 2, 0.75],
    ['piece', 4, 1.5],
    ['pinch', 4, 1],
    [null, 1, 0.33],
  ])('rounds %s for a third of %d', (unit, quantity, expected) => {
    expect(scaleQuantity(quantity, unit, 3, 1)).toBe(expected)
  })

  it.each<[Unit, number]>([
    ['g', 1],
    ['kg', 0.01],
    ['tsp', 0.25],
    ['piece', 0.5],
  ])('never shows 0 %s', (unit, smallest) => {
    expect(scaleQuantity(smallest, unit, 100, 1)).toBe(smallest)
  })
})

describe('formatQuantity', () => {
  it.each<[number, Unit, string]>([
    [0.25, 'tsp', '¼'],
    [1.5, 'piece', '1 ½'],
    [2.75, 'tbsp', '2 ¾'],
    [3, 'tsp', '3'],
    [0.25, 'kg', '0.25'],
  ])('writes %d %s as %s', (quantity, unit, expected) => {
    expect(formatQuantity(quantity, unit)).toBe(expected)
  })
})
