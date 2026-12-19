import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import { Card, CardTitle, CardContent } from '@/components/ui/card'

describe('Card (ui)', () => {
  it('Renders its slot', () => {
    const wrapper = mount(Card, { slots: { default: 'Content' } })

    expect(wrapper.text()).toBe('Content')
  })

  it('Lets a custom class win over the default one', () => {
    const wrapper = mount(Card, { attrs: { class: 'p-2' } })

    expect(wrapper.classes()).toContain('p-2')
    expect(wrapper.classes()).not.toContain('p-surface')
  })

  it('Renders the title as a level 3 heading by default', () => {
    const wrapper = mount(CardTitle, { slots: { default: 'Title' } })

    expect(wrapper.element.tagName).toBe('H3')
  })

  it('Renders the title with another heading level when asked', () => {
    const wrapper = mount(CardTitle, { props: { as: 'h2' }, slots: { default: 'Title' } })

    expect(wrapper.element.tagName).toBe('H2')
  })

  it('Renders the content slot', () => {
    const wrapper = mount(CardContent, { slots: { default: 'Body' } })

    expect(wrapper.text()).toBe('Body')
  })
})
