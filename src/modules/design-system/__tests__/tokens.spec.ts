import { describe, it, expect } from '@jest/globals'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { contrastPairs, tokenGroups, tokens } from '../tokens'

const css = readFileSync(join(process.cwd(), 'src/assets/main.css'), 'utf8')

// Names declared in the @theme block, without the leading dashes. main.css is the source of truth for this list.
function themeTokenNames(source: string): string[] {
  const block = source.match(/@theme(?:\s+static)?\s*\{([^}]*)\}/)?.[1]
  if (block === undefined) throw new Error('No @theme block found in main.css')
  return [...block.matchAll(/^\s*--([a-z0-9-]+):/gm)].map((match) => match[1])
}

const declared = themeTokenNames(css)
const documented = tokens.map((token) => token.name)

describe('documented tokens and @theme', () => {
  it('finds the tokens of @theme', () => {
    expect(declared.length).toBeGreaterThan(20)
  })

  it('documents every token declared in @theme', () => {
    const missing = declared.filter((name) => !documented.includes(name))
    expect(missing).toEqual([])
  })

  it('documents no token that @theme does not declare', () => {
    const unknown = documented.filter((name) => !declared.includes(name))
    expect(unknown).toEqual([])
  })

  it('documents each token once', () => {
    expect(new Set(documented).size).toBe(documented.length)
  })

  it('gives each token a role and a known group', () => {
    const groups = tokenGroups.map((group) => group.id)
    for (const token of tokens) {
      expect(token.role.trim()).not.toBe('')
      expect(groups).toContain(token.group)
    }
  })

  it('uses only documented tokens in the contrast pairs', () => {
    for (const pair of contrastPairs) {
      expect(documented).toContain(pair.foreground)
      expect(documented).toContain(pair.background)
    }
  })
})

describe('@theme in the production CSS', () => {
  // Tailwind 4 only writes the tokens that a class uses. Without `static`, a token nobody uses yet disappears from
  // the built CSS and its row on the page would show an empty preview and "not available"
  it('is declared static, so that unused tokens are still in the built CSS', () => {
    expect(css).toMatch(/@theme\s+static\s*\{/)
  })
})

describe('the parsing of @theme', () => {
  it('fails on a stylesheet without @theme instead of passing on an empty list', () => {
    expect(() => themeTokenNames('body { color: red }')).toThrow('No @theme block')
  })

  it('ignores a custom property declared outside @theme', () => {
    const names = themeTokenNames(':root { --outside: 1 } @theme { --color-ink: #000; }')
    expect(names).toEqual(['color-ink'])
  })

  it('reads a static @theme too', () => {
    expect(themeTokenNames('@theme static { --color-ink: #000; }')).toEqual(['color-ink'])
  })
})
