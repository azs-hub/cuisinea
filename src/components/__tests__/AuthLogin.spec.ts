import { describe, it, expect, jest, beforeEach } from '@jest/globals'
import { mount, flushPromises } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { createTestingPinia } from '@pinia/testing'
import AuthLogin from '@/components/auth/AuthLogin.vue'
import { useAuthStore } from '@/stores/user'
import { userLogin } from '@/utilities/services/UserService'
import { getFakeUser } from '@/mocks/user.mock'

const mockPush = jest.fn()
const mockRoute = { query: {} as Record<string, unknown> }

jest.mock('vue-router', () => ({
  ...jest.requireActual<typeof import('vue-router')>('vue-router'),
  useRouter: () => ({ push: mockPush }),
  useRoute: () => mockRoute,
}))

jest.mock('@/utilities/services/UserService', () => ({
  userLogin: jest.fn(),
}))

// PvForm is a PrimeVue component: this stub only renders its content and lets the test emit "submit"
const PvForm = defineComponent({
  name: 'PvForm',
  emits: ['submit'],
  render() {
    return this.$slots.default?.()
  },
})

const credentials = { username: 'ana', password: 'Ana123' }

const mockGlobalOptions = () => {
  return {
    global: {
      plugins: [createTestingPinia({ createSpy: jest.fn })],
      components: { PvForm },
      stubs: ['PvFormField', 'PvInputText', 'PvPassword', 'PvMessage', 'PvButton', 'RouterLink'],
    },
  }
}

const login = async (wrapper: ReturnType<typeof mount>, valid = true) => {
  wrapper.findComponent(PvForm).vm.$emit('submit', { values: credentials, valid })
  await flushPromises()
}

describe('AuthLogin', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockRoute.query = {}
    jest.mocked(userLogin).mockResolvedValue(getFakeUser())
  })

  it('Logs in with the username and the password', async () => {
    const wrapper = mount(AuthLogin, mockGlobalOptions())

    await login(wrapper)

    expect(userLogin).toHaveBeenCalledWith(credentials.username, credentials.password)
    expect(useAuthStore().setUser).toHaveBeenCalledTimes(1)
  })

  it('Does not log in when the form is not valid', async () => {
    const wrapper = mount(AuthLogin, mockGlobalOptions())

    await login(wrapper, false)

    expect(userLogin).not.toHaveBeenCalled()
    expect(mockPush).not.toHaveBeenCalled()
  })

  it('Goes to the home page by default', async () => {
    const wrapper = mount(AuthLogin, mockGlobalOptions())

    await login(wrapper)

    expect(mockPush).toHaveBeenCalledWith('/')
  })

  it('Goes back to the page the user asked for', async () => {
    mockRoute.query = { redirect: '/user/my-account' }
    const wrapper = mount(AuthLogin, mockGlobalOptions())

    await login(wrapper)

    expect(mockPush).toHaveBeenCalledWith('/user/my-account')
  })

  it.each(['https://evil.example.com', '//evil.example.com', '/\\evil.example.com'])(
    'Ignores a redirect to another site: %s',
    async (redirect) => {
      mockRoute.query = { redirect }
      const wrapper = mount(AuthLogin, mockGlobalOptions())

      await login(wrapper)

      expect(mockPush).toHaveBeenCalledWith('/')
    }
  )
})
