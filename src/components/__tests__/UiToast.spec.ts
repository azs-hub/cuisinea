import { describe, it, expect, afterEach } from '@jest/globals'
import { DOMWrapper, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { Toaster, toast } from '@/components/ui/toast'

let wrapper: VueWrapper | undefined

afterEach(() => {
  toast.close()
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

async function mountToaster() {
  wrapper = mount(Toaster, { attachTo: document.body })
  await flushPromises()
}

const body = () => new DOMWrapper(document.body)
const toasts = () => body().findAll('[data-slot="toast"]')

describe('Toast', () => {
  it('shows a toast fired from outside any component', async () => {
    await mountToaster()
    toast.add({ title: 'Recipe saved', description: 'It is in your recipes.', status: 'success' })
    await flushPromises()
    expect(toasts()).toHaveLength(1)
    expect(toasts()[0].text()).toContain('Recipe saved')
    expect(toasts()[0].text()).toContain('It is in your recipes.')
    expect(toasts()[0].attributes('data-status')).toBe('success')
  })

  it('has a labelled notifications landmark', async () => {
    await mountToaster()
    const landmark = body().find('[role="region"]')
    expect(landmark.attributes('aria-label')).toContain('Notifications')
  })

  it('announces an error to assistive tech right away (foreground)', async () => {
    await mountToaster()
    toast.add({ title: 'Could not save', status: 'error', type: 'foreground' })
    await flushPromises()
    // The announcement is rendered in its own live region, a frame after the toast
    await new Promise((resolve) => setTimeout(resolve, 100))
    const live = body().find('[role="alert"]')
    expect(live.exists()).toBe(true)
    expect(live.attributes('aria-live')).toBe('assertive')
    expect(live.text()).toContain('Could not save')
  })

  it('closes with its close button, which has an accessible name', async () => {
    await mountToaster()
    toast.add({ title: 'Recipe saved', duration: 0 })
    await flushPromises()
    const close = toasts()[0].find('button[aria-label="Close"]')
    expect(close.exists()).toBe(true)
    await close.trigger('click')
    await flushPromises()
    expect(toasts().every((t) => t.attributes('data-state') === 'closed')).toBe(true)
  })

  it('keeps a loading toast open instead of dismissing it', async () => {
    await mountToaster()
    toast.add({ title: 'Saving…', status: 'loading' })
    await flushPromises()
    expect(toasts()[0].attributes('data-state')).toBe('open')
  })
})
