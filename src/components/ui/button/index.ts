import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Button } from './Button.vue'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-ink font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        // Filled burgundy, as in the mockups
        default: 'bg-ink text-cream hover:bg-ink-muted',
        // Outlined on cream
        outline: 'bg-cream text-ink hover:bg-tag',
        // Tomato red, for the main call to action
        accent: 'bg-accent border-accent text-cream hover:bg-accent/90',
        ghost: 'border-transparent bg-transparent text-ink hover:bg-tag',
        link: 'border-transparent bg-transparent text-ink underline decoration-accent decoration-wavy underline-offset-8',
      },
      size: {
        default: 'min-h-control px-6 text-control',
        sm: 'min-h-control-sm px-4 text-sm',
        icon: 'size-control',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
