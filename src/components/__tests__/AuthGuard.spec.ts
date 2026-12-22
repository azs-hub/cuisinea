import { describe, it, expect, beforeEach } from '@jest/globals'
import { setActivePinia, createPinia } from 'pinia'
import type { RouteLocationNormalized } from 'vue-router'
import { routes, requireAuth } from '@/router'
import { useAuthStore } from '@/stores/user'
import { getFakeUser } from '@/mocks/user.mock'

const authRoutes = routes.find((route) => route.name === 'auth')?.children ?? []

const to = (route: Pick<RouteLocationNormalized, 'fullPath' | 'meta'>) =>
  route as RouteLocationNormalized

describe('Auth guard', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it.each(['my-account', 'my-recipes'])('Requires a user for the route %s', (name) => {
    const route = authRoutes.find((authRoute) => authRoute.name === name)

    expect(route?.meta?.requiresAuth).toBe(true)
  })

  it('Requires a user for the favourites page', () => {
    expect(routes.find((route) => route.name === 'favourites')?.meta?.requiresAuth).toBe(true)
  })

  it.each(['login', 'register'])('Does not require a user for the route %s', (name) => {
    const route = authRoutes.find((authRoute) => authRoute.name === name)

    expect(route?.meta?.requiresAuth).toBeFalsy()
  })

  it('Redirects a logged out user to the login page, remembering the page', () => {
    const result = requireAuth(to({ fullPath: '/user/my-account', meta: { requiresAuth: true } }))

    expect(result).toEqual({ name: 'login', query: { redirect: '/user/my-account' } })
  })

  it('Lets a logged in user open the page', () => {
    useAuthStore().setUser(getFakeUser())

    const result = requireAuth(to({ fullPath: '/user/my-account', meta: { requiresAuth: true } }))

    expect(result).toBeUndefined()
  })

  it('Lets a logged out user open a public page', () => {
    const result = requireAuth(to({ fullPath: '/', meta: {} }))

    expect(result).toBeUndefined()
  })
})
