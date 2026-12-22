import { describe, it, expect, afterEach, jest } from '@jest/globals'
import { DOMWrapper, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

let wrapper: VueWrapper | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

// Mounts an account menu. The list is rendered in a portal, in document.body.
async function mountMenu() {
  const onProfile = jest.fn()
  const onLogout = jest.fn()
  const Host = defineComponent({
    setup() {
      return () =>
        h(DropdownMenu, null, () => [
          h(DropdownMenuTrigger, null, () =>
            h('button', { type: 'button', 'aria-label': 'Account' }, 'AZ')
          ),
          h(DropdownMenuContent, null, () => [
            h(DropdownMenuItem, { onSelect: onProfile }, () => 'My recipes'),
            h(DropdownMenuItem, { onSelect: onLogout }, () => 'Log out'),
          ]),
        ])
    },
  })
  wrapper = mount(Host, { attachTo: document.body })
  await flushPromises()
  return { onProfile, onLogout }
}

const body = () => new DOMWrapper(document.body)
const trigger = () => body().find('button[aria-label="Account"]')
const menu = () => body().find('[role="menu"]')
const items = () => body().findAll('[role="menuitem"]')
const activeElement = () => new DOMWrapper(document.activeElement as HTMLElement)

async function press(target: DOMWrapper<Element>, key: string) {
  await target.trigger('keydown', { key })
  await flushPromises()
}

async function openWith(key: string) {
  ;(trigger().element as HTMLElement).focus()
  await press(trigger(), key)
}

describe('DropdownMenu (ui)', () => {
  it('Is closed at first and the trigger says it opens a menu', async () => {
    await mountMenu()

    expect(trigger().attributes('aria-haspopup')).toBe('menu')
    expect(trigger().attributes('aria-expanded')).toBe('false')
    expect(menu().exists()).toBe(false)
  })

  it.each(['Enter', ' ', 'ArrowDown'])(
    'Opens with "%s" and focuses the first item',
    async (key) => {
      await mountMenu()

      await openWith(key)

      expect(trigger().attributes('aria-expanded')).toBe('true')
      expect(items().map((item) => item.text())).toEqual(['My recipes', 'Log out'])
      expect(activeElement().text()).toBe('My recipes')
    }
  )

  it('Moves between the items with the arrow keys', async () => {
    await mountMenu()
    await openWith('Enter')

    await press(activeElement(), 'ArrowDown')
    expect(activeElement().text()).toBe('Log out')

    await press(activeElement(), 'ArrowUp')
    expect(activeElement().text()).toBe('My recipes')
  })

  it('Runs only the chosen item with Enter, then closes', async () => {
    const { onProfile, onLogout } = await mountMenu()
    await openWith('Enter')
    await press(activeElement(), 'ArrowDown')

    await press(activeElement(), 'Enter')

    expect(onLogout).toHaveBeenCalledTimes(1)
    expect(onProfile).not.toHaveBeenCalled()
    expect(menu().exists()).toBe(false)
  })

  it('Closes with Escape, runs nothing and gives the focus back to the trigger', async () => {
    const { onProfile, onLogout } = await mountMenu()
    await openWith('Enter')

    await press(activeElement(), 'Escape')

    expect(menu().exists()).toBe(false)
    expect(onProfile).not.toHaveBeenCalled()
    expect(onLogout).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(trigger().element)
  })
})
