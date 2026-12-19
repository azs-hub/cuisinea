import { describe, it, expect } from '@jest/globals'
import { cn } from '@/lib/utils'

describe('cn', () => {
  it('lets the last class win on a default Tailwind conflict', () => {
    expect(cn('px-4', 'px-6')).toBe('px-6')
  })

  it.each([
    ['rounded-card', 'rounded-full'],
    ['rounded-panel', 'rounded-none'],
    ['shadow-hard', 'shadow-none'],
  ])('knows our @theme token %s conflicts with %s', (token, override) => {
    expect(cn(token, override)).toBe(override)
    expect(cn(override, token)).toBe(token)
  })

  it('keeps classes that do not conflict', () => {
    expect(cn('rounded-card', 'shadow-hard-sm')).toBe('rounded-card shadow-hard-sm')
  })
})
