import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import { Button } from '@/components/ui/button'

describe('Button (ui)', () => {
  it('Renders its slot in a button', () => {
    const wrapper = mount(Button, { slots: { default: 'Log in' } })

    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.text()).toBe('Log in')
  })

  it('Applies the default variant', () => {
    const wrapper = mount(Button)

    expect(wrapper.classes()).toContain('bg-ink')
  })

  it('Applies the requested variant', () => {
    const wrapper = mount(Button, { props: { variant: 'accent' } })

    expect(wrapper.classes()).toContain('bg-accent')
    expect(wrapper.classes()).not.toContain('bg-ink')
  })

  it('Lets a custom class win over the variant class', () => {
    const wrapper = mount(Button, { attrs: { class: 'px-2' } })

    expect(wrapper.classes()).toContain('px-2')
    expect(wrapper.classes()).not.toContain('px-6')
  })

  it('Renders another element with the as prop', () => {
    const wrapper = mount(Button, { props: { as: 'a' } })

    expect(wrapper.element.tagName).toBe('A')
  })
})
