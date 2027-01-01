import { http, HttpResponse } from 'msw'
import type { Recipe } from '@/modules/recipes/domain/schemas'

type RecipeSummary = Pick<Recipe, 'id' | 'title'>

const recipes: RecipeSummary[] = [
  { id: 'recipe-1', title: 'Tomato soup' },
  { id: 'recipe-2', title: 'Apple crumble' },
]

// Routes to come (not implemented yet):
//   POST   /api/auth/register
//   POST   /api/auth/login
//   GET    /api/recipes/:id
//   POST   /api/recipes
//   PUT    /api/recipes/:id
//   DELETE /api/recipes/:id
//   GET    /api/favorites
//   PUT    /api/favorites/:recipeId
//   DELETE /api/favorites/:recipeId
export const handlers = [
  http.get('/api/recipes', () => HttpResponse.json(recipes))
]
