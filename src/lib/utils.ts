import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// tailwind-merge only knows the default Tailwind scale. Our @theme tokens (src/assets/main.css) must be
// declared here, otherwise `rounded-card` and `rounded-full` are not seen as a conflict and both stay.
// Keep this list in sync with --radius-*, --shadow-*, --spacing-* and --text-* in @theme
// (src/lib/__tests__/theme-tokens.spec.ts fails when they drift apart).
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['card', 'panel'],
      shadow: ['hard', 'hard-sm'],
      spacing: ['control', 'control-sm', 'field', 'surface', 'toast'],
      text: ['control'],
    },
  },
})

// Merge conditional class names, and let the last Tailwind class win on conflicts
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
