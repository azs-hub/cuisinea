import { describe, it, expect } from '@jest/globals'
import { canManageRecipe } from '../permissions'

describe('canManageRecipe (R1)', () => {
  const recipe = { authorId: 'ana' }

  it('lets the author manage the recipe', () => {
    expect(canManageRecipe(recipe, 'ana')).toBe(true)
  })

  it.each(['ben', null])('refuses %s', (userId) => {
    expect(canManageRecipe(recipe, userId)).toBe(false)
  })
})
