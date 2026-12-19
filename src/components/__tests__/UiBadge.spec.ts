import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import { Badge } from '@/components/ui/badge'

describe('Badge (ui)', () => {
  it('Renders its slot in a span', () => {
    const wrapper = mount(Badge, { slots: { default: 'Dessert' } })

    expect(wrapper.element.tagName).toBe('SPAN')
    expect(wrapper.text()).toBe('Dessert')
  })

  it('Applies the default variant', () => {
    const wrapper = mount(Badge)

    expect(wrapper.classes()).toContain('bg-tag')
  })

  it('Applies the requested variant', () => {
    const wrapper = mount(Badge, { props: { variant: 'accent' } })

    expect(wrapper.classes()).toContain('bg-accent')
    expect(wrapper.classes()).not.toContain('bg-tag')
  })

  it('Lets the parent set a category colour with a class, without a new variant', () => {
    const wrapper = mount(Badge, { attrs: { class: 'bg-tint-pink' } })

    expect(wrapper.classes()).toContain('bg-tint-pink')
    expect(wrapper.classes()).not.toContain('bg-tag')
  })
})
