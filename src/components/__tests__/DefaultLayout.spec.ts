import { describe, it, expect, afterEach, beforeEach } from '@jest/globals'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import NavBar from '@/components/NavBar.vue'
import { useAuthStore } from '@/stores/user'
import { getFakeUser } from '@/mocks/user.mock'
import { router } from './mock-router'

let wrapper: VueWrapper | undefined

beforeEach(() => localStorage.clear())

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

async function mountLayout(path: string) {
  const pinia = createPinia()
  setActivePinia(pinia)
  const store = useAuthStore()
  store.setUser(getFakeUser())
  router.push(path)
  await router.isReady()
  await flushPromises()
  wrapper = mount(DefaultLayout, {
    global: { plugins: [router, pinia] },
    slots: { default: '<p>page content</p>' },
  })
  return { view: wrapper, store }
}

describe('DefaultLayout', () => {
  it('Puts the page between the navigation and a neutral footer', async () => {
    const { view } = await mountLayout('/')

    expect(view.get('#content').text()).toBe('page content')
    expect(view.get('footer').text()).not.toContain('Vue')
  })

  it('Logs out and leaves a protected page', async () => {
    const { view, store } = await mountLayout('/favourites')

    view.getComponent(NavBar).vm.$emit('logout')
    await flushPromises()

    expect(store.user).toBeNull()
    expect(router.currentRoute.value.name).toBe('home')
  })

  it('Logs out and stays on a public page', async () => {
    const { view, store } = await mountLayout('/recipes')

    view.getComponent(NavBar).vm.$emit('logout')
    await flushPromises()

    expect(store.user).toBeNull()
    expect(router.currentRoute.value.path).toBe('/recipes')
  })
})
