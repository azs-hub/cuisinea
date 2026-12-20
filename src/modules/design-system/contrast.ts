// WCAG 2 contrast ratio between two hex colors, in pure TS (no DOM, no framework).
// https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio

/** Minimum ratio for normal text at level AA */
export const AA_NORMAL_TEXT = 4.5

type Rgb = [number, number, number]

/** Reads `#rgb` or `#rrggbb`. Anything else (a named color, `rgb()`...) is not handled: null. */
export function parseHex(color: string): Rgb | null {
  const hex = color.trim().replace(/^#/, '')
  const full = /^[0-9a-f]{3}$/i.test(hex)
    ? hex
        .split('')
        .map((digit) => digit + digit)
        .join('')
    : hex
  if (!/^[0-9a-f]{6}$/i.test(full)) return null
  return [0, 2, 4].map((start) => parseInt(full.slice(start, start + 2), 16)) as Rgb
}

function relativeLuminance([red, green, blue]: Rgb): number {
  const [r, g, b] = [red, green, blue].map((channel) => {
    const value = channel / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** The ratio from 1 to 21, or null when one of the colors cannot be read */
export function contrastRatio(foreground: string, background: string): number | null {
  const fg = parseHex(foreground)
  const bg = parseHex(background)
  if (!fg || !bg) return null
  const [lighter, darker] = [relativeLuminance(fg), relativeLuminance(bg)].sort((a, b) => b - a)
  return (lighter + 0.05) / (darker + 0.05)
}
