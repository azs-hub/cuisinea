import { describe, it, expect, afterEach } from '@jest/globals'
import { DOMWrapper, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

let wrapper: VueWrapper | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

// Mounts a level filter like the one in the catalogue mockup. The list is rendered in a portal, in document.body.
async function mountSelect(initial?: string) {
  const selected = ref<string | undefined>(initial)
  const Host = defineComponent({
    setup() {
      return () =>
        h(
          Select,
          {
            modelValue: selected.value,
            'onUpdate:modelValue': (value: string | undefined) => (selected.value = value),
          },
          () => [
            h(SelectTrigger, { 'aria-label': 'Level' }, () =>
              h(SelectValue, { placeholder: 'Any level' })
            ),
            h(SelectContent, null, () => [
              h(SelectItem, { value: 'easy' }, () => 'Easy'),
              h(SelectItem, { value: 'medium' }, () => 'Medium'),
              h(SelectItem, { value: 'hard' }, () => 'Hard'),
            ]),
          ]
        )
    },
  })
  wrapper = mount(Host, { attachTo: document.body })
  await flushPromises()
  return { selected }
}

const body = () => new DOMWrapper(document.body)
const trigger = () => body().find('[role="combobox"]')
const options = () => body().findAll('[role="option"]')
const activeElement = () => new DOMWrapper(document.activeElement as HTMLElement)

async function openWithKeyboard() {
  ;(trigger().element as HTMLElement).focus()
  await trigger().trigger('keydown', { key: 'Enter' })
  await flushPromises()
}

describe('Select (ui)', () => {
  it('Exposes a combobox that is closed at first and shows the placeholder', async () => {
    await mountSelect()

    expect(trigger().exists()).toBe(true)
    expect(trigger().attributes('aria-expanded')).toBe('false')
    expect(trigger().text()).toContain('Any level')
    expect(body().find('[role="listbox"]').exists()).toBe(false)
  })

  it('Opens the list with the Enter key and exposes the options', async () => {
    await mountSelect()

    await openWithKeyboard()

    expect(trigger().attributes('aria-expanded')).toBe('true')
    expect(body().find('[role="listbox"]').exists()).toBe(true)
    expect(options().map((option) => option.text())).toEqual(['Easy', 'Medium', 'Hard'])
  })

  it('Moves between the options with the arrow keys', async () => {
    await mountSelect()
    await openWithKeyboard()
    const first = activeElement()
    expect(first.text()).toBe('Easy')

    await first.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()

    expect(activeElement().text()).toBe('Medium')
  })

  it('Selects the highlighted option with Enter, closes the list and gives the focus back', async () => {
    const { selected } = await mountSelect()
    await openWithKeyboard()
    await activeElement().trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()

    await activeElement().trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(selected.value).toBe('medium')
    expect(trigger().text()).toContain('Medium')
    expect(trigger().attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(trigger().element)
  })

  it('Opens and selects with the mouse', async () => {
    const { selected } = await mountSelect()

    // Same sequence as a real click: reka-ui opens on pointerdown, ignores the release of that first click,
    // then selects an option on pointerup
    await trigger().trigger('pointerdown', { button: 0, ctrlKey: false, pointerType: 'mouse' })
    await flushPromises()
    expect(trigger().attributes('aria-expanded')).toBe('true')
    await trigger().trigger('pointerup', { button: 0, pointerType: 'mouse' })

    await options()[2].trigger('pointerdown', { button: 0, pointerType: 'mouse' })
    await options()[2].trigger('pointerup', { button: 0, pointerType: 'mouse' })
    await flushPromises()

    expect(selected.value).toBe('hard')
    expect(trigger().attributes('aria-expanded')).toBe('false')
  })

  it('Marks the selected option for screen readers', async () => {
    await mountSelect('hard')

    await openWithKeyboard()

    const selectedOptions = options().filter(
      (option) => option.attributes('aria-selected') === 'true'
    )
    expect(selectedOptions.map((option) => option.text())).toEqual(['Hard'])
  })

  it('Closes with Escape without changing the value', async () => {
    const { selected } = await mountSelect('easy')
    await openWithKeyboard()
    await activeElement().trigger('keydown', { key: 'ArrowDown' })

    await activeElement().trigger('keydown', { key: 'Escape' })
    await flushPromises()

    expect(selected.value).toBe('easy')
    expect(trigger().attributes('aria-expanded')).toBe('false')
    expect(body().find('[role="listbox"]').exists()).toBe(false)
  })
})
