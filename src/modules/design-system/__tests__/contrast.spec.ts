import { describe, it, expect } from '@jest/globals'
import { AA_NORMAL_TEXT, contrastRatio, parseHex } from '../contrast'

describe('parseHex', () => {
  it('reads #rrggbb and #rgb, with or without spaces around', () => {
    expect(parseHex('#4a1424')).toEqual([74, 20, 36])
    expect(parseHex('  #fff ')).toEqual([255, 255, 255])
  })

  it.each(['', 'red', 'rgb(0, 0, 0)', '#12345', '#gggggg'])('returns null for %p', (value) => {
    expect(parseHex(value)).toBeNull()
  })
})

describe('contrastRatio', () => {
  it('gives 21 for black on white, in either order', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 5)
  })

  it('gives 1 for a color on itself', () => {
    expect(contrastRatio('#a8281c', '#a8281c')).toBeCloseTo(1, 5)
  })

  it('matches a ratio known from the WCAG tools (#777 on white is 4.48)', () => {
    expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.48, 2)
  })

  it('returns null, not a made-up number, when a color cannot be read', () => {
    expect(contrastRatio('not a color', '#ffffff')).toBeNull()
  })

  it('sits just under the AA threshold for #777 on white', () => {
    expect(contrastRatio('#777777', '#ffffff')).toBeLessThan(AA_NORMAL_TEXT)
  })
})
