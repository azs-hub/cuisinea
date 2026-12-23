import { Recipe } from '@/modules/recipes/types'
import { getFakeRecipes } from '@/mocks/recipe.mock'

export const fetchMyRecipes = async (
  listLength: number,
  currentPage: number
): Promise<Recipe[]> => {
  try {
    if (listLength > 0 && currentPage) {
      return await getFakeRecipes(listLength)
    } else {
      throw new Error('No recipes found')
    }
  } catch (error) {
    throw new Error('My Recipes failed: ' + (error instanceof Error ? error.message : String(error)))
  }
}
