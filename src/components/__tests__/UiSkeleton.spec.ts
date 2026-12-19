import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import { Skeleton } from '@/components/ui/skeleton'

describe('Skeleton', () => {
  it('is hidden from screen readers (decoration only)', () => {
    const wrapper = mount(Skeleton)
    expect(wrapper.attributes('aria-hidden')).toBe('true')
  })

  it('pulses, and stops pulsing with prefers-reduced-motion', () => {
    const classes = mount(Skeleton).classes()
    expect(classes).toContain('animate-pulse')
    expect(classes).toContain('motion-reduce:animate-none')
  })

  it('lets the parent set the size and wins over the default radius', () => {
    const classes = mount(Skeleton, { props: { class: 'h-6 w-40 rounded-full' } }).classes()
    expect(classes).toContain('h-6')
    expect(classes).toContain('w-40')
    expect(classes).toContain('rounded-full')
    expect(classes).not.toContain('rounded-card')
  })
})
