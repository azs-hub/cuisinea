import { describe, it, expect, jest, beforeEach } from '@jest/globals'
import { mount, flushPromises } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import AuthRegister from '@/components/auth/AuthRegister.vue'
import UserForm from '@/components/auth/UserForm.vue'
import { useAuthStore } from '@/stores/user'
import { userRegister } from '@/utilities/services/UserService'
import { getFakeUser } from '@/mocks/user.mock'

const mockPush = jest.fn()

jest.mock('vue-router', () => ({
  ...jest.requireActual<typeof import('vue-router')>('vue-router'),
  useRouter: () => ({ push: mockPush }),
}))

jest.mock('@/utilities/services/UserService', () => ({
  userRegister: jest.fn(),
}))

const formValues = {
  username: 'newcook',
  email: 'newcook@example.com',
  password: 'Secret1',
  passwordConfirmation: 'Secret1',
}

const mockGlobalOptions = () => {
  return {
    global: {
      plugins: [createTestingPinia({ createSpy: jest.fn })],
      stubs: { UserForm: true },
    },
  }
}

const submitForm = async (wrapper: ReturnType<typeof mount>, valid = true) => {
  wrapper.findComponent(UserForm).vm.$emit('submit', { values: formValues, valid })
  await flushPromises()
}

describe('AuthRegister', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('Displays the register form', () => {
    const wrapper = mount(AuthRegister, mockGlobalOptions())
    expect(wrapper.findComponent(UserForm).exists()).toBeTruthy()
  })

  it('Registers with the username and the email, never the password', async () => {
    jest.mocked(userRegister).mockResolvedValue(getFakeUser())
    const wrapper = mount(AuthRegister, mockGlobalOptions())

    await submitForm(wrapper)

    expect(userRegister).toHaveBeenCalledTimes(1)
    expect(userRegister).toHaveBeenCalledWith(formValues.username, formValues.email)
  })

  it('Saves the new user and goes to the home page', async () => {
    const user = getFakeUser()
    jest.mocked(userRegister).mockResolvedValue(user)
    const wrapper = mount(AuthRegister, mockGlobalOptions())
    const authStore = useAuthStore()

    await submitForm(wrapper)

    expect(authStore.setUser).toHaveBeenCalledWith(user)
    expect(mockPush).toHaveBeenCalledWith('/')
  })

  it('Does not register when the form is not valid', async () => {
    const wrapper = mount(AuthRegister, mockGlobalOptions())

    await submitForm(wrapper, false)

    expect(userRegister).not.toHaveBeenCalled()
    expect(mockPush).not.toHaveBeenCalled()
  })

  it('Displays the error when the registration fails', async () => {
    jest.mocked(userRegister).mockRejectedValue(new Error('Register failed: already exist'))
    const wrapper = mount(AuthRegister, mockGlobalOptions())

    await submitForm(wrapper)

    expect(wrapper.findComponent(UserForm).props('apiError')).toBe('Register failed: already exist')
    expect(mockPush).not.toHaveBeenCalled()
  })
})
