import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merge conditional class names, and let the last Tailwind class win on conflicts
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
