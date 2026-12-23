import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import type { Component } from 'vue'

const Page = { template: '<div />' }

export async function mountAuthView(view: Component, url: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: Page },
      { path: '/favourites', component: Page },
      { path: '/user/login', name: 'login', component: Page },
      { path: '/user/register', name: 'register', component: Page },
    ],
  })
  router.push(url)
  await router.isReady()
  const pinia = createPinia()
  setActivePinia(pinia)
  const wrapper = mount(view, { global: { plugins: [router, pinia] }, attachTo: document.body })
  return { wrapper, router }
}

export async function fillAndSubmit(
  wrapper: Awaited<ReturnType<typeof mountAuthView>>['wrapper'],
  values: Record<string, string>
) {
  for (const [id, value] of Object.entries(values)) await wrapper.get(`#${id}`).setValue(value)
  await wrapper.get('form').trigger('submit')
  await settle()
}

// vee-validate validates on the next tick of the event loop, not only in microtasks
export async function settle() {
  await flushPromises()
  await new Promise((resolve) => setTimeout(resolve, 20))
  await flushPromises()
}
