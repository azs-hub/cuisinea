import { describe, it, expect, beforeEach } from '@jest/globals'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '@/stores/user'

const freshStore = () => {
  setActivePinia(createPinia())
  return useAuthStore()
}

describe('Auth store session', () => {
  beforeEach(() => localStorage.clear())

  it('Keeps the session after a reload', async () => {
    await freshStore().login({ email: 'anais@cuisinea.demo', password: 'cuisinea' })

    expect(freshStore().user?.displayName).toBe('Anaïs')
  })

  it.each([
    ['not JSON', '{oops'],
    ['the v1 shape', JSON.stringify({ id: '1', username: 'ana', email: 'a@b.c', token: 't' })],
  ])('Ignores a stored session which is %s', (_case, stored) => {
    localStorage.setItem('user', stored)

    expect(freshStore().user).toBeNull()
  })
})
