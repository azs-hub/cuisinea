import { describe, it, expect, afterEach } from '@jest/globals'
import { DOMWrapper, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import NavBar from '@/components/NavBar.vue'
import { router } from './mock-router'

let wrapper: VueWrapper | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

async function mountNavBar(user: { displayName: string } | null) {
  router.push('/')
  await router.isReady()
  wrapper = mount(NavBar, {
    props: { user },
    attachTo: document.body,
    global: { plugins: [router] },
  })
  await flushPromises()
  return wrapper
}

const navLinks = (view: VueWrapper) =>
  view.findAll('nav[aria-label="Main"] a').map((link) => [link.text(), link.attributes('href')])

describe('NavBar', () => {
  it('Offers a visitor the recipes, log in and sign up', async () => {
    const view = await mountNavBar(null)

    expect(navLinks(view)).toEqual([['Recipes', '/recipes']])
    expect(view.get('[data-testid="navbar-login-btn"]').attributes('href')).toBe('/user/login')
    expect(view.get('[data-testid="navbar-signup-btn"]').attributes('href')).toBe('/user/register')
    expect(view.find('[data-testid="navbar-account-btn"]').exists()).toBe(false)
  })

  it('Offers a logged in user their pages and the account menu instead', async () => {
    const view = await mountNavBar({ displayName: 'Anna Smith' })

    expect(navLinks(view)).toEqual([
      ['Recipes', '/recipes'],
      ['My recipes', '/user/my-recipes'],
      ['Favourites', '/favourites'],
    ])
    const account = view.get('[data-testid="navbar-account-btn"]')
    expect(account.attributes('aria-label')).toBe('Account menu for Anna Smith')
    expect(account.text()).toBe('AS')
    expect(view.find('[data-testid="navbar-login-btn"]').exists()).toBe(false)
  })

  it('Asks to log out from the account menu, without doing it itself', async () => {
    const view = await mountNavBar({ displayName: 'anna' })
    await view.get('[data-testid="navbar-account-btn"]').trigger('keydown', { key: 'Enter' })
    await flushPromises()

    const item = new DOMWrapper(document.body).get('[role="menuitem"]')
    expect(item.text()).toBe('Log out')
    await item.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(view.emitted('logout')).toHaveLength(1)
  })

  it('Marks the link of the current page', async () => {
    const view = await mountNavBar(null)
    await router.push('/recipes')
    await flushPromises()

    expect(view.get('nav a').attributes('aria-current')).toBe('page')
  })
})
