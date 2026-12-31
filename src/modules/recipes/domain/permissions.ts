import type { Recipe } from './schemas'

/** R1: only the author edits or deletes a recipe. The server enforces it, this drives the UI. */
export const canManageRecipe = (recipe: Pick<Recipe, 'authorId'>, userId: string | null): boolean =>
  userId !== null && recipe.authorId === userId
