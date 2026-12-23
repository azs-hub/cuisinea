import { describe, it, expect, beforeEach } from '@jest/globals'
import RegisterView from '@/modules/auth/views/RegisterView.vue'
import { useAuthStore } from '@/stores/user'
import { fillAndSubmit, mountAuthView, settle } from './auth-helpers'

const newCook = {
  'register-name': 'Sam',
  'register-email': 'sam@example.com',
  'register-password': 'long enough',
}

describe('RegisterView', () => {
  beforeEach(() => {
    localStorage.clear()
    document.body.innerHTML = ''
  })

  it('Creates the account, logs in and never stores the password', async () => {
    const { wrapper, router } = await mountAuthView(RegisterView, '/user/register')

    await fillAndSubmit(wrapper, newCook)

    expect(useAuthStore().user?.displayName).toBe('Sam')
    expect(router.currentRoute.value.fullPath).toBe('/')
    expect(localStorage.getItem('user')).not.toContain('long enough')
  })

  it('Refuses a password shorter than 8 characters', async () => {
    const { wrapper } = await mountAuthView(RegisterView, '/user/register')

    await fillAndSubmit(wrapper, { ...newCook, 'register-password': '1234567' })

    const password = wrapper.get('#register-password')
    expect(password.attributes('aria-describedby')).toBe(
      'register-password-hint register-password-error'
    )
    expect(document.activeElement).toBe(password.element)
    expect(useAuthStore().user).toBeNull()
  })

  it('Shows a taken email on the email field, until it is corrected', async () => {
    const { wrapper } = await mountAuthView(RegisterView, '/user/register')

    await fillAndSubmit(wrapper, { ...newCook, 'register-email': 'Anais@cuisinea.demo' })

    const email = wrapper.get('#register-email')
    expect(wrapper.get('#register-email-error').text()).toBe(
      'An account already exists for this email.'
    )
    expect(email.attributes('aria-describedby')).toBe('register-email-error')
    expect(document.activeElement).toBe(email.element)

    await email.setValue('sam@example.com')
    await settle()

    expect(wrapper.find('#register-email-error').exists()).toBe(false)
  })

  it('Shows no error while the user types for the first time', async () => {
    const { wrapper } = await mountAuthView(RegisterView, '/user/register')

    await wrapper.get('#register-email').setValue('sam@')
    await settle()

    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
  })
})
