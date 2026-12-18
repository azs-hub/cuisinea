import { describe, it, expect } from '@jest/globals'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

// Mounts a two-tab set, like the Log in / Sign up tabs of the mockups.
// reka-ui registers tabs and panels after mount, so we wait before asserting.
async function mountTabs(
  tabsProps: Record<string, unknown> = { defaultValue: 'login' },
  listClass?: string
) {
  const Host = defineComponent({
    setup() {
      return () =>
        h(Tabs, tabsProps, () => [
          h(TabsList, { class: listClass }, () => [
            h(TabsTrigger, { value: 'login' }, () => 'Log in'),
            h(TabsTrigger, { value: 'signup' }, () => 'Sign up'),
          ]),
          h(TabsContent, { value: 'login' }, () => 'Login form'),
          h(TabsContent, { value: 'signup' }, () => 'Signup form'),
        ])
    },
  })
  const wrapper = mount(Host, { attachTo: document.body })
  await flushPromises()
  return wrapper
}

const activePanel = (wrapper: Awaited<ReturnType<typeof mountTabs>>) =>
  wrapper.find('[role="tabpanel"][data-state="active"]')

describe('Tabs (ui)', () => {
  it('Exposes the tablist and tab roles', async () => {
    const wrapper = await mountTabs()

    expect(wrapper.find('[role="tablist"]').exists()).toBe(true)
    expect(wrapper.findAll('[role="tab"]')).toHaveLength(2)
    wrapper.unmount()
  })

  it('Selects the default tab and shows only its panel', async () => {
    const wrapper = await mountTabs()
    const [login, signup] = wrapper.findAll('[role="tab"]')

    expect(login.attributes('aria-selected')).toBe('true')
    expect(signup.attributes('aria-selected')).toBe('false')
    expect(activePanel(wrapper).text()).toBe('Login form')
    expect(wrapper.text()).not.toContain('Signup form')
    wrapper.unmount()
  })

  it('Links each tab to its panel for screen readers', async () => {
    const wrapper = await mountTabs()
    const login = wrapper.find('[role="tab"]')
    const panel = activePanel(wrapper)

    expect(login.attributes('aria-controls')).toBe(panel.attributes('id'))
    expect(panel.attributes('aria-labelledby')).toBe(login.attributes('id'))
    wrapper.unmount()
  })

  it('Switches panel on click', async () => {
    const wrapper = await mountTabs()

    // reka-ui activates a tab on mousedown (left button, no ctrl key)
    await wrapper.findAll('[role="tab"]')[1].trigger('mousedown', { button: 0 })

    expect(wrapper.findAll('[role="tab"]')[1].attributes('aria-selected')).toBe('true')
    expect(activePanel(wrapper).text()).toBe('Signup form')
    wrapper.unmount()
  })

  it('Moves focus and selection to the next tab with the right arrow key', async () => {
    const wrapper = await mountTabs()
    const [login] = wrapper.findAll('[role="tab"]')
    ;(login.element as HTMLElement).focus()

    await login.trigger('keydown', { key: 'ArrowRight' })
    await flushPromises()

    const [, signup] = wrapper.findAll('[role="tab"]')
    expect(document.activeElement).toBe(signup.element)
    expect(signup.attributes('aria-selected')).toBe('true')
    expect(activePanel(wrapper).text()).toBe('Signup form')
    wrapper.unmount()
  })

  it('Takes the unselected tabs out of the tab order (arrow keys move between them)', async () => {
    const wrapper = await mountTabs()
    const [, signup] = wrapper.findAll('[role="tab"]')

    expect(signup.attributes('tabindex')).toBe('-1')
    wrapper.unmount()
  })

  it('Lets a custom class win over the default one', async () => {
    const wrapper = await mountTabs({ defaultValue: 'login' }, 'p-4')
    const list = wrapper.find('[role="tablist"]')

    expect(list.classes()).toContain('p-4')
    expect(list.classes()).not.toContain('p-1')
    wrapper.unmount()
  })
})
