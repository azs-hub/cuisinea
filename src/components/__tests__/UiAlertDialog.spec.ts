import { describe, it, expect, afterEach, jest } from '@jest/globals'
import { DOMWrapper, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

let wrapper: VueWrapper | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

// The delete confirmation of US-06. The content is rendered in a portal, in document.body.
function mountDeleteDialog(onConfirm: () => void = () => {}) {
  const Host = defineComponent({
    setup() {
      return () =>
        h(AlertDialog, null, () => [
          h(AlertDialogTrigger, null, () => h('button', { type: 'button' }, 'Delete')),
          h(AlertDialogContent, null, () => [
            h(AlertDialogTitle, null, () => 'Delete this recipe?'),
            h(AlertDialogDescription, null, () => 'Its favorites are deleted too.'),
            h(AlertDialogCancel, null, () => 'Cancel'),
            h(AlertDialogAction, { onClick: onConfirm }, () => 'Delete'),
          ]),
        ])
    },
  })
  wrapper = mount(Host, { attachTo: document.body })
}

const body = () => new DOMWrapper(document.body)
const dialog = () => body().find('[role="alertdialog"]')
const triggerButton = () => wrapper!.find('button')

async function open() {
  await triggerButton().trigger('click')
  await flushPromises()
}

describe('AlertDialog', () => {
  it('is closed until the trigger is activated, then opens as an alertdialog', async () => {
    mountDeleteDialog()
    expect(dialog().exists()).toBe(false)
    await open()
    expect(dialog().exists()).toBe(true)
  })

  it('is named by its title and described by its description', async () => {
    mountDeleteDialog()
    await open()
    const el = dialog().element
    const title = body().find('[data-slot="alert-dialog-title"]').element
    const description = body().find('[data-slot="alert-dialog-description"]').element
    expect(el.getAttribute('aria-labelledby')).toBe(title.id)
    expect(el.getAttribute('aria-describedby')).toBe(description.id)
  })

  it('puts the focus on the safe answer (Cancel) when it opens', async () => {
    mountDeleteDialog()
    await open()
    expect(document.activeElement?.textContent).toBe('Cancel')
  })

  it('does not close when the user clicks outside: an answer is expected', async () => {
    mountDeleteDialog()
    await open()
    await body().find('[data-slot="alert-dialog-overlay"]').trigger('pointerdown')
    await flushPromises()
    expect(dialog().exists()).toBe(true)
  })

  it('closes with Escape without confirming', async () => {
    const onConfirm = jest.fn()
    mountDeleteDialog(onConfirm)
    await open()
    await dialog().trigger('keydown', { key: 'Escape' })
    await flushPromises()
    expect(dialog().exists()).toBe(false)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('closes with Cancel without confirming', async () => {
    const onConfirm = jest.fn()
    mountDeleteDialog(onConfirm)
    await open()
    await body().find('[data-slot="alert-dialog-cancel"]').trigger('click')
    await flushPromises()
    expect(dialog().exists()).toBe(false)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('confirms and closes with the Action button', async () => {
    const onConfirm = jest.fn()
    mountDeleteDialog(onConfirm)
    await open()
    await body().find('[data-slot="alert-dialog-action"]').trigger('click')
    await flushPromises()
    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(dialog().exists()).toBe(false)
  })
})
