// Variants of the ui components, with one line on when to use each.
//
// Each record is keyed by the variant names that the component itself declares (cva), through its exported type.
// A variant added to or removed from a component without being documented here is a type error in `vue-tsc`,
// so these lists cannot drift silently. Only type imports: this file stays pure data.
import type { BadgeVariants } from '@/components/ui/badge'
import type { ButtonVariants } from '@/components/ui/button'

export type ButtonVariantName = NonNullable<ButtonVariants['variant']>
export type ButtonSizeName = NonNullable<ButtonVariants['size']>
export type BadgeVariantName = NonNullable<BadgeVariants['variant']>

export const buttonVariantDocs: Record<ButtonVariantName, string> = {
  default: 'Filled burgundy. The usual action.',
  outline: 'Outlined on cream. A secondary action next to a main one.',
  accent: 'Tomato red. The one main call to action of a screen.',
  ghost: 'No border until hovered. Toolbars and quiet actions.',
  link: 'Underlined text. Navigation inside a sentence.',
}

export const buttonSizeDocs: Record<ButtonSizeName, string> = {
  default: 'Height of --spacing-control.',
  sm: 'Height of --spacing-control-sm.',
  icon: 'Square, for an icon alone. Needs an aria-label.',
}

export const badgeVariantDocs: Record<BadgeVariantName, string> = {
  default: 'Pink tag pill. A recipe tag.',
  outline: 'Outlined on cream. A neutral label.',
  accent: 'Tomato red. Something to notice.',
}
