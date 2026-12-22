import { describe, it, expect, afterEach, jest } from '@jest/globals'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import DesignSystemView from '../DesignSystemView.vue'
import { routes } from '@/router'
import { tokenGroups, tokens } from '../tokens'

let wrapper: VueWrapper | undefined

afterEach(() => {
  jest.restoreAllMocks()
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

// jsdom loads no stylesheet (main.css is mapped to an empty object), so the values the page reads from the
// browser are given here, the way the browser would give them
const themeValues: Record<string, string> = {
  '--color-ink': '#4a1424',
  '--color-cream': '#fff6e9',
  '--color-ink-soft': '#6b3342',
  '--color-accent': '#a8281c',
  '--color-tag': '#fbe3ea',
  '--color-tag-ink': '#8f2d52',
  '--color-banner': '#f7c9d4',
  '--color-field': '#ffffff',
}

function provideThemeValues(values: Record<string, string>) {
  jest.spyOn(window, 'getComputedStyle').mockReturnValue({
    getPropertyValue: (name: string) => values[name] ?? '',
  } as CSSStyleDeclaration)
}

async function mountView(values: Record<string, string> = themeValues) {
  provideThemeValues(values)
  wrapper = mount(DesignSystemView, { attachTo: document.body })
  await flushPromises()
  return wrapper
}

// The row of a token in the table of its group, found by the exact name in its row header
function tokenRow(view: VueWrapper, group: string, name: string) {
  const row = view
    .get(`[data-testid="tokens-${group}"]`)
    .findAll('tbody tr')
    .find((tr) => tr.get('th').text() === `--${name}`)
  if (!row) throw new Error(`No row for --${name}`)
  return row
}

describe('DesignSystemView', () => {
  it('has one h1 and a labelled section for each group of tokens', async () => {
    const view = await mountView()
    expect(view.findAll('h1')).toHaveLength(1)
    for (const group of tokenGroups) {
      const section = view.get(`[data-testid="tokens-${group.id}"]`)
      expect(section.get('h3').text()).toBe(group.title)
      expect(section.attributes('aria-labelledby')).toBe(section.get('h3').attributes('id'))
    }
  })

  it('lists every documented token with its name, its role and a table caption', async () => {
    const view = await mountView()
    const text = view.text()
    for (const token of tokens) {
      expect(text).toContain(`--${token.name}`)
      expect(text).toContain(token.role)
    }
    for (const table of view.findAll('table')) expect(table.find('caption').exists()).toBe(true)
  })

  it('writes the value read from the stylesheet as text, not only as a color', async () => {
    const view = await mountView()
    expect(tokenRow(view, 'brand', 'color-ink').text()).toContain('#4a1424')
  })

  it('hides the color swatches from assistive tech: the name and the value say the same thing', async () => {
    const view = await mountView()
    const swatches = view.findAll('tbody tr td:first-child > span')
    expect(swatches.length).toBe(tokens.length)
    for (const swatch of swatches) expect(swatch.attributes('aria-hidden')).toBe('true')
  })

  it('says "not available" instead of an empty cell when a value cannot be read', async () => {
    const view = await mountView({})
    expect(tokenRow(view, 'brand', 'color-ink').text()).toContain('not available')
  })

  it('shows each contrast ratio and its AA verdict as text', async () => {
    const view = await mountView()
    const rows = view.get('[data-testid="contrast"]').findAll('tbody tr')
    expect(rows.length).toBeGreaterThan(0)
    // #4a1424 on #fff6e9 is 13.84:1
    expect(rows[0].text()).toContain('13.84:1')
    expect(rows[0].text()).toContain('passes AA')
  })

  it('says "fails AA" for a pair under the threshold', async () => {
    const view = await mountView({ ...themeValues, '--color-ink': '#cccccc' })
    const rows = view.get('[data-testid="contrast"]').findAll('tbody tr')
    expect(rows[0].text()).toContain('fails AA')
  })

  it('does not claim a verdict when the colors cannot be read', async () => {
    const view = await mountView({})
    const rows = view.get('[data-testid="contrast"]').findAll('tbody tr')
    expect(rows[0].text()).toContain('not checked')
    expect(rows[0].text()).not.toContain('passes AA')
  })

  it.each([
    'button',
    'badge',
    'input',
    'select',
    'tabs',
    'card',
    'alert-dialog',
    'dropdown-menu',
    'toast',
    'skeleton',
  ])('shows the %s component in a titled section', async (name) => {
    const view = await mountView()
    const section = view.get(`[data-testid="component-${name}"]`)
    expect(section.get('h3').text()).not.toBe('')
  })

  it('shows every variant of Button, each one also with a disabled state', async () => {
    const view = await mountView()
    const buttons = view.get('[data-testid="component-button"]').findAll('[data-slot="button"]')
    // 5 variants x (3 sizes + 1 disabled)
    expect(buttons).toHaveLength(20)
    expect(buttons.filter((button) => button.attributes('disabled') !== undefined)).toHaveLength(5)
  })

  it('gives every Input of the page a label, and the invalid one its error message', async () => {
    const view = await mountView()
    for (const input of view.get('[data-testid="component-input"]').findAll('input')) {
      expect(view.find(`label[for="${input.attributes('id')}"]`).exists()).toBe(true)
    }
    const invalid = view.get('#ds-input-invalid')
    expect(invalid.attributes('aria-invalid')).toBe('true')
    expect(view.get(`#${invalid.attributes('aria-describedby')}`).text()).not.toBe('')
  })

  it('marks the loading skeleton zone busy and hides the blocks themselves', async () => {
    const view = await mountView()
    const zone = view.get('[data-testid="component-skeleton"] [aria-busy="true"]')
    for (const block of zone.findAll('[data-slot="skeleton"]')) {
      expect(block.attributes('aria-hidden')).toBe('true')
    }
  })
})

describe('route /design-system', () => {
  const route = routes.find((candidate) => candidate.name === 'design-system')

  it('exists, is public and is loaded on demand', () => {
    expect(route?.path).toBe('/design-system')
    expect(route).not.toHaveProperty('meta.requiresAuth')
    // A function means a dynamic import(): the page is a separate chunk, not in the main bundle
    expect(typeof route?.component).toBe('function')
  })
})
