import { describe, it, expect } from '@jest/globals'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { cn } from '@/lib/utils'

const root = process.cwd()
const css = readFileSync(join(root, 'src/assets/main.css'), 'utf8')

// Token names declared in the @theme block, without the leading dashes
const themeTokens = new Set([...css.matchAll(/^\s*--([a-z0-9-]+):/gm)].map((match) => match[1]))

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return sourceFiles(path)
    return /\.(vue|ts)$/.test(name) ? [path] : []
  })
}
const uiFiles = sourceFiles(join(root, 'src/components/ui'))

// A class that names a token which is not in @theme fails silently (bg-tomato is the example): no CSS, no error
const roleTokens = [
  'spacing-control',
  'spacing-control-sm',
  'spacing-field',
  'spacing-surface',
  'spacing-toast',
  'text-control',
  'color-field',
]

describe('theme tokens', () => {
  it.each(roleTokens)('declares --%s in @theme', (token) => {
    expect(themeTokens.has(token)).toBe(true)
  })

  it('has no arbitrary pixel value or bg-white left in ui components', () => {
    const offenders = uiFiles.flatMap((file) => {
      const source = readFileSync(file, 'utf8')
      return [...source.matchAll(/\b[a-z-]+-\[\d+(?:\.\d+)?(?:px|rem)\]|\bbg-white\b/g)].map(
        (match) => `${file.replace(root, '')}: ${match[0]}`
      )
    })
    expect(offenders).toEqual([])
  })

  it('uses only role tokens that exist, for every spacing utility of the ui components', () => {
    const used = new Set(
      uiFiles.flatMap((file) =>
        [
          ...readFileSync(file, 'utf8').matchAll(
            /\b(?:p|min-h|size)-(control-sm|control|field|surface|toast)\b/g
          ),
        ].map((match) => `spacing-${match[1]}`)
      )
    )
    expect(used.size).toBeGreaterThan(0)
    for (const token of used) expect(themeTokens.has(token)).toBe(true)
  })
})

describe('cn with the spacing tokens', () => {
  it.each([
    ['p-surface', 'p-2'],
    ['p-toast', 'p-2'],
    ['min-h-control', 'min-h-0'],
    ['min-h-field', 'min-h-0'],
    ['size-control', 'size-6'],
  ])('lets %s lose against %s', (token, override) => {
    expect(cn(token, override)).toBe(override)
  })

  it('lets text-control and a text color coexist, but not two font sizes', () => {
    expect(cn('text-control', 'text-ink')).toBe('text-control text-ink')
    expect(cn('text-control', 'text-sm')).toBe('text-sm')
  })
})
