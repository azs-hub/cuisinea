import { describe, it, expect } from '@jest/globals'
import { recipeInputSchema, recipeSchema, type RecipeInput } from '../schemas'

const input: RecipeInput = {
  title: 'Tomato soup',
  description: '',
  photo: 'soup',
  category: 'Starter',
  tags: ['Soup'],
  servings: 4,
  level: 'Easy',
  cost: '€',
  prepTimeMin: 10,
  cookTimeMin: 20,
  ingredients: [{ name: 'Tomato', quantity: 6, unit: 'piece', note: '' }],
  steps: [{ text: 'Simmer' }],
  authorTip: '',
}

const failedFields = (value: unknown) =>
  recipeInputSchema.safeParse(value).error?.issues.map((issue) => issue.path[0]) ?? []

describe('recipeInputSchema', () => {
  it('accepts a complete recipe', () => {
    expect(recipeInputSchema.safeParse(input).success).toBe(true)
  })

  it('reports each missing required field (R2, US-05)', () => {
    const empty = { ...input, title: ' ', category: undefined, ingredients: [], steps: [] }

    expect(failedFields(empty)).toEqual(['title', 'category', 'ingredients', 'steps'])
  })

  it('refuses less than one serving (R2)', () => {
    expect(failedFields({ ...input, servings: 0 })).toEqual(['servings'])
  })

  it.each([
    ['more than 3 tags', ['Soup', 'Vegan', 'Italian', 'Salad']],
    ['an unknown tag', ['Breakfast']],
    ['the same tag twice', ['Soup', 'Soup']],
  ])('refuses %s (R7)', (_, tags) => {
    expect(failedFields({ ...input, tags })).toEqual(['tags'])
  })

  it('accepts an ingredient to taste, without quantity or unit', () => {
    const ingredients = [{ name: 'Salt', quantity: null, unit: null, note: '' }]

    expect(recipeInputSchema.safeParse({ ...input, ingredients }).success).toBe(true)
  })

  it('drops the author and id sent by a form (R1)', () => {
    const parsed = recipeInputSchema.parse({ ...input, id: 'x', authorId: 'someone-else' })

    expect(parsed).not.toHaveProperty('authorId')
    expect(parsed).not.toHaveProperty('id')
  })

  it('needs id, author and dates once saved', () => {
    expect(recipeSchema.safeParse(input).success).toBe(false)
  })
})
