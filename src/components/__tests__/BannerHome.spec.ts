import { describe, it, expect, beforeEach, jest } from '@jest/globals'
import { mount, flushPromises } from '@vue/test-utils'
import BannerHome from '@/components/home/BannerHome.vue'
import { RecipeCategory } from '@/modules/recipes/types'
import { getFakeAllCategoriesRecipes } from '@/mocks/recipe.mock'
import { router } from './mock-router'
import { createTestingPinia } from '@pinia/testing'
import { useRecipesStore } from '@/modules/recipes/store'

const recipesCategories: RecipeCategory[] = getFakeAllCategoriesRecipes()

jest.mock('@/modules/recipes/api', () => ({
  getAllRecipeCategories: () => recipesCategories,
}))

const selectedCategory: RecipeCategory = recipesCategories[0]

// One testing Pinia per test, shared by the test and the mounted component
let pinia: ReturnType<typeof createTestingPinia>

const mockGlobalOptions = () => {
  return {
    global: {
      plugins: [
        router,
        pinia,
      ],
      renderStubDefaultSlot: true,
      stubs: ['IconTomato', 'IconCabbage', 'IconCarrot', 'IconLine', 'PvButton'],
    },
  }
}

describe('BannerHome', () => {
  let recipesStore: any = null

  beforeEach(() => {
    jest.clearAllMocks()
    // jest.mocked(getAllRecipeCategories).mockReset()

    // createTestingPinia makes this Pinia the active one, so the store below is the component's store
    pinia = createTestingPinia({
      createSpy: jest.fn,
      stubActions: false,
    })
    recipesStore = useRecipesStore()
  })

  it('Displays the Banner', () => {
    const wrapper = mount(BannerHome, mockGlobalOptions())
    const previewContainer = wrapper.find('[data-testid="home-banner"]')
    expect(previewContainer.exists()).toBeTruthy()
  })

  it('Fetch all categories', async () => {
    mount(BannerHome, mockGlobalOptions())
    // the categories come from an async call
    await flushPromises()
    expect(recipesStore.categories).toEqual(recipesCategories)
  })

  it('Select and Unselect a Category when click on category button', async () => {
    const wrapper = mount(BannerHome, mockGlobalOptions())
    // the categories come from an async call
    await flushPromises()
    const categoryBtn = wrapper.findComponent('pv-button-stub')

    expect(categoryBtn.exists()).toBeTruthy()
    expect(recipesStore.isCategorySelected).toBeFalsy()
    expect(categoryBtn.attributes('label')).toBe(selectedCategory.label)

    categoryBtn.trigger('click')

    expect(recipesStore.isCategorySelected).toBeTruthy()
    expect(recipesStore.getSelectedCategory).toStrictEqual(selectedCategory)

    categoryBtn.trigger('click')
    expect(recipesStore.isCategorySelected).toBeFalsy()
    expect(recipesStore.getSelectedCategory).toStrictEqual({} as RecipeCategory)
  })
})
