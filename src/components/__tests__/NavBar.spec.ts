import { describe, it, expect, jest, beforeEach } from '@jest/globals'
import { mount } from '@vue/test-utils'
import NavBar from '@/components/NavBar.vue'
import { Recipe } from '@/modules/recipes/types'
import { getFakeRecipes } from '@/mocks/recipe.mock'
import { router } from './mock-router'
import { setActivePinia, createPinia } from 'pinia'
import { createTestingPinia } from '@pinia/testing'
import { useAuthStore } from '@/stores/user'
import PrimeVue from 'primevue/config'

import Menubar from 'primevue/menubar'
import Dropdown from 'primevue/dropdown'

const recipes: Recipe[] = getFakeRecipes(5)

const mockGlobalOptions = () => {
  return {
    // shallow: true,
    props: { recipes: recipes },
    global: {
      plugins: [
        PrimeVue,
        router,
        createTestingPinia({
          createSpy: jest.fn,
          stubActions: false,
        }),
      ],
      renderStubDefaultSlot: true,
      stubs: ['PvInputText', 'PvAvatar', 'PvButton', 'PvMenu'],
      components: {
        PvMenubar: Menubar,
        PvDropdown: Dropdown,
      },

      // directives: {
      //   ripple() {
      //     /* stub */
      //   },
      // },
    },
  }
}

describe('NavBar', () => {
  let authStore: any = null

  beforeEach(() => {
    jest.clearAllMocks()
    setActivePinia(createPinia())
    authStore = useAuthStore()
  })

  it('Displays the navbar', () => {
    const wrapper = mount(NavBar, mockGlobalOptions())
    const previewContainer = wrapper.find('[data-testid="navbar"]')

    expect(previewContainer.exists()).toBeTruthy()
  })

  it('Displays the Login Button and redirect to the page', () => {
    console.log(localStorage.getItem('user'))
    const wrapper = mount(NavBar, mockGlobalOptions())
    const previewContainer = wrapper.find('[data-testid="navbar-login-btn"]')

    console.log(wrapper.html())

    expect(previewContainer.exists()).toBeTruthy()
  })
})
