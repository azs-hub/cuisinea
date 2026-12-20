// What the page shows about the tokens declared in the @theme block of src/assets/main.css.
// Pure data, no framework import: the Nuxt and Next ports reuse this file as is.
//
// The values (#4a1424, 2.75rem...) are NOT copied here. main.css is the only place that holds them, and the page
// reads them from the browser. This file holds what a stylesheet cannot say: which group a token belongs to and what
// it is for. A test fails when a name exists in @theme but not here, or here but not in @theme.

export type TokenGroup = 'typography' | 'brand' | 'category' | 'size' | 'radius' | 'shadow'

export interface TokenDoc {
  /** The custom property without its leading dashes, for example `color-ink` for `--color-ink` */
  name: string
  group: TokenGroup
  role: string
}

export const tokenGroups: { id: TokenGroup; title: string }[] = [
  { id: 'typography', title: 'Typography' },
  { id: 'brand', title: 'Brand colors' },
  { id: 'category', title: 'Category tints' },
  { id: 'size', title: 'Sizes and spacing' },
  { id: 'radius', title: 'Radius' },
  { id: 'shadow', title: 'Shadows' },
]

export const tokens: TokenDoc[] = [
  { name: 'font-display', group: 'typography', role: 'Headings (h1 to h3)' },
  { name: 'font-sans', group: 'typography', role: 'Body text' },

  { name: 'color-ink', group: 'brand', role: 'Text, borders and hard shadows' },
  { name: 'color-ink-soft', group: 'brand', role: 'Secondary text' },
  { name: 'color-ink-muted', group: 'brand', role: 'Hover of the filled burgundy button' },
  { name: 'color-cream', group: 'brand', role: 'Page background' },
  { name: 'color-banner', group: 'brand', role: 'Pink home banner' },
  { name: 'color-accent', group: 'brand', role: 'Actions and hearts (tomato red)' },
  { name: 'color-tag', group: 'brand', role: 'Tag pill background' },
  { name: 'color-tag-ink', group: 'brand', role: 'Tag pill text' },
  { name: 'color-line', group: 'brand', role: 'Thin card borders and skeleton blocks' },
  { name: 'color-leaf', group: 'brand', role: 'Green accents, success' },
  { name: 'color-field', group: 'brand', role: 'Background of a text field' },

  { name: 'color-tint-pink', group: 'category', role: 'Photo placeholder and category tint' },
  { name: 'color-tint-lilac', group: 'category', role: 'Photo placeholder and category tint' },
  { name: 'color-tint-sage', group: 'category', role: 'Photo placeholder and category tint' },
  { name: 'color-tint-mint', group: 'category', role: 'Photo placeholder and category tint' },
  { name: 'color-tint-sand', group: 'category', role: 'Photo placeholder and category tint' },
  { name: 'color-tint-butter', group: 'category', role: 'Photo placeholder and category tint' },

  { name: 'spacing-control', group: 'size', role: 'Height of a button and a select trigger' },
  {
    name: 'spacing-control-sm',
    group: 'size',
    role: 'Height of a small button, a tab and a select item',
  },
  { name: 'spacing-field', group: 'size', role: 'Height of a text field' },
  { name: 'spacing-surface', group: 'size', role: 'Padding of a card or a panel' },
  { name: 'spacing-toast', group: 'size', role: 'Padding of a toast, denser than a card' },
  { name: 'text-control', group: 'size', role: 'Text size of buttons and fields' },

  { name: 'radius-card', group: 'radius', role: 'Cards, fields and select triggers' },
  { name: 'radius-panel', group: 'radius', role: 'Panels and dialogs' },

  { name: 'shadow-hard', group: 'shadow', role: 'Raised card, dialog and toast' },
  { name: 'shadow-hard-sm', group: 'shadow', role: 'Small raised element' },
]

/** A text color on a background color: the page shows the ratio as text, not only as colors */
export interface ContrastPair {
  foreground: string
  background: string
  use: string
}

export const contrastPairs: ContrastPair[] = [
  { foreground: 'color-ink', background: 'color-cream', use: 'Body text on the page' },
  { foreground: 'color-ink-soft', background: 'color-cream', use: 'Secondary text' },
  { foreground: 'color-cream', background: 'color-ink', use: 'Filled button' },
  { foreground: 'color-cream', background: 'color-accent', use: 'Accent button and accent badge' },
  { foreground: 'color-tag-ink', background: 'color-tag', use: 'Tag pill and default badge' },
  { foreground: 'color-ink', background: 'color-banner', use: 'Text on the home banner' },
  { foreground: 'color-ink', background: 'color-field', use: 'Text in a field' },
]
