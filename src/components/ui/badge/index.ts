import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Badge } from './Badge.vue'

export const badgeVariants = cva(
  'inline-flex w-fit items-center justify-center gap-1 whitespace-nowrap rounded-full border-2 px-3 py-1 text-sm font-bold [&_svg]:size-3.5 [&_svg]:shrink-0',
  {
    variants: {
      // The variant is the type of badge. A category colour is not a variant: the parent passes it with `class`,
      // so a new category never changes this component (open/closed principle)
      variant: {
        // Pink tag pill, as in the mockups
        default: 'border-transparent bg-tag text-tag-ink',
        outline: 'border-ink bg-cream text-ink',
        accent: 'border-transparent bg-accent text-cream',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export type BadgeVariants = VariantProps<typeof badgeVariants>
