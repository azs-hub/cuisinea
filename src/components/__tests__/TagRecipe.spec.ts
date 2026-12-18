import { describe, it, expect, jest } from '@jest/globals'
import { mount } from '@vue/test-utils'
import TagRecipe from '@/modules/recipes/components/TagRecipe.vue'
import { RecipeCategory } from '@/modules/recipes/types'
import { getFakeTags } from '@/mocks/recipe.mock'
import { router } from './mock-router'

const tags: RecipeCategory[] = getFakeTags()

const mockGlobalOptions = () => {
  return {
    props: { tags },
    global: {
      plugins: [router],
      stubs: ['PvTag'],
    },
  }
}

describe('CardRecipe', () => {
  it('Displays the Recipe wrapper', () => {
    const wrapper = mount(TagRecipe, mockGlobalOptions())
    const previewContainer = wrapper.find('[data-testid="recipe-tags"]')
    expect(previewContainer.exists()).toBeTruthy()
  })

  it('Redirect to the category recipes page', () => {
    const wrapper = mount(TagRecipe, mockGlobalOptions())
    const push = jest.spyOn(router, 'push')
    const link = wrapper.find('[data-testid="recipe-tags-link"]')

    expect(link.exists()).toBeTruthy()

    link.trigger('click')

    expect(push).toHaveBeenCalledTimes(1)
    expect(push).toHaveBeenCalledWith({
      name: 'recipesCategory',
      params: {
        categoryId: tags[0].id,
      },
    })
  })
})
