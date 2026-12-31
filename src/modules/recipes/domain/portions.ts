import type { Unit } from './schemas'

// R6: smallest step shown for each unit, which is also the minimum
const STEP: Record<Unit, number> = {
  g: 1,
  ml: 1,
  kg: 0.01,
  l: 0.01,
  tsp: 0.25,
  tbsp: 0.25,
  piece: 0.5,
  pinch: 1,
}
// The specs say nothing about a quantity without a unit: two decimals until decided
const NO_UNIT_STEP = 0.01

const FRACTIONS: Record<number, string> = { 0.25: '¼', 0.5: '½', 0.75: '¾' }
const FRACTION_UNITS: readonly Unit[] = ['tsp', 'tbsp', 'piece']

/** Always scales from the base quantity, so rounding errors never pile up. */
export const scaleQuantity = (
  quantity: number | null,
  unit: Unit | null,
  recipeServings: number,
  targetServings: number
): number | null => {
  if (quantity === null) return null

  const step = unit ? STEP[unit] : NO_UNIT_STEP
  const steps = Math.round((quantity * targetServings) / recipeServings / step)
  // toFixed removes float noise such as 0.07 * 100
  return Number((Math.max(steps, 1) * step).toFixed(2))
}

/** Presentation of an already rounded quantity. */
export const formatQuantity = (quantity: number, unit: Unit | null): string => {
  const whole = Math.trunc(quantity)
  const fraction = FRACTIONS[quantity - whole]

  if (!unit || !FRACTION_UNITS.includes(unit) || !fraction) return String(quantity)
  return whole ? `${whole} ${fraction}` : fraction
}
