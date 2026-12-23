import { describe, it, expect, beforeEach } from '@jest/globals'
import LoginView from '@/modules/auth/views/LoginView.vue'
import { useAuthStore } from '@/stores/user'
import { fillAndSubmit, mountAuthView } from './auth-helpers'

const anais = { 'login-email': 'anais@cuisinea.demo', 'login-password': 'cuisinea' }

describe('LoginView', () => {
  beforeEach(() => {
    localStorage.clear()
    document.body.innerHTML = ''
  })

  it.each(['anais@cuisinea.demo', 'guest@cuisinea.demo'])(
    'Logs in with the displayed demo account %s',
    async (email) => {
      const { wrapper, router } = await mountAuthView(LoginView, '/user/login')
      expect(wrapper.text()).toContain(email)

      await fillAndSubmit(wrapper, { ...anais, 'login-email': email })

      expect(useAuthStore().user?.email).toBe(email)
      expect(router.currentRoute.value.fullPath).toBe('/')
    }
  )

  it('Goes back to the page the user asked for', async () => {
    const { wrapper, router } = await mountAuthView(LoginView, '/user/login?redirect=/favourites')

    await fillAndSubmit(wrapper, anais)

    expect(router.currentRoute.value.fullPath).toBe('/favourites')
  })

  it.each(['https://evil.example.com', '//evil.example.com', '/\\evil.example.com'])(
    'Ignores a redirect to another site: %s',
    async (redirect) => {
      const { wrapper, router } = await mountAuthView(
        LoginView,
        `/user/login?redirect=${encodeURIComponent(redirect)}`
      )

      await fillAndSubmit(wrapper, anais)

      expect(router.currentRoute.value.fullPath).toBe('/')
    }
  )

  it('Links each input error to its field and focuses the first one', async () => {
    const { wrapper } = await mountAuthView(LoginView, '/user/login')

    await fillAndSubmit(wrapper, {})

    const email = wrapper.get('#login-email')
    expect(email.attributes('aria-invalid')).toBe('true')
    expect(email.attributes('aria-describedby')).toBe('login-email-error')
    expect(wrapper.get('#login-email-error').text()).toBe('Enter your email.')
    expect(document.activeElement).toBe(email.element)
    expect(useAuthStore().user).toBeNull()
  })

  it.each([
    ['wrong password', { ...anais, 'login-password': 'nope' }],
    ['unknown email', { ...anais, 'login-email': 'nobody@cuisinea.demo' }],
  ])('Does not say which field is wrong: %s', async (_case, values) => {
    const { wrapper } = await mountAuthView(LoginView, '/user/login')

    await fillAndSubmit(wrapper, values)

    expect(wrapper.get('[role="alert"]').text()).toBe('Email or password is incorrect.')
    for (const id of ['#login-email', '#login-password']) {
      expect(wrapper.get(id).attributes('aria-describedby')).toBe('login-error')
    }
    expect(useAuthStore().user).toBeNull()
  })

  it('Keeps the asked page when switching to sign up, and offers no password reset', async () => {
    const { wrapper } = await mountAuthView(LoginView, '/user/login?redirect=/favourites')

    const links = wrapper.findAll('nav[aria-label="Account"] a')

    expect(links[0].attributes('aria-current')).toBe('page')
    expect(links[1].attributes('href')).toBe('/user/register?redirect=/favourites')
    expect(wrapper.text()).not.toMatch(/forgot/i)
  })
})
