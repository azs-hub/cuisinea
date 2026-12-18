import { describe, it, expect, beforeEach } from '@jest/globals'
import { setActivePinia, createPinia } from 'pinia'
import { useRecipesStore } from '@/modules/recipes/store'
import { getFakeAllCategoriesRecipes, getFakeRecipes } from '@/mocks/recipe.mock'

const category = getFakeAllCategoriesRecipes()[0]

describe('RecipesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('Starts with an empty state', () => {
    const store = useRecipesStore()

    expect(store.latestRecipes).toEqual([])
    expect(store.categories).toEqual([])
    expect(store.selectedCategory).toEqual({})
  })

  it('Does not share its state between two Pinia instances', () => {
    const firstStore = useRecipesStore()
    firstStore.latestRecipes = getFakeRecipes(3)
    firstStore.setSelectedCategory(category)

    setActivePinia(createPinia())
    const secondStore = useRecipesStore()

    expect(secondStore.latestRecipes).toEqual([])
    expect(secondStore.selectedCategory).toEqual({})
  })

  it('Restores the initial state with $reset', () => {
    const store = useRecipesStore()
    store.latestRecipes = getFakeRecipes(3)
    store.setSelectedCategory(category)

    store.$reset()

    expect(store.latestRecipes).toEqual([])
    expect(store.selectedCategory).toEqual({})
  })

  it('Selects a category, then unselects it when it is selected again', () => {
    const store = useRecipesStore()

    store.setSelectedCategory(category)
    expect(store.isCategorySelected).toBe(true)

    store.setSelectedCategory(category)
    expect(store.isCategorySelected).toBe(false)
  })
})
