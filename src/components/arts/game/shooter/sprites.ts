// All art is code: rows of palette characters. Edit a row to change a pixel.

export const SHIP = [
  '......rr........',
  '.....rrrr.......',
  '..dgwwwwwww.....',
  '.dgwwwwwwwwww...',
  'ddwwwwwwwcccwwww',
  '.dgwwwwwwwwww...',
  '..dgwwwwwww.....',
  '.....rrrr.......',
  '......rr........',
] as const
export const SHIP_PAL = { w: '#e9eefc', g: '#8fa0d8', d: '#4a5aa8', c: '#6fe3ff', r: '#d9534f' }

export const MINI_SHIP = [
  '..rw...',
  'wwwwwc.',
  '..rw...',
] as const

export const SAUCER = [
  '...rrrrr...',
  '..rraaarr..',
  '.rrrrrrrrr.',
  'rrkrkrkrkrr',
  '.rrrrrrrrr.',
  '..ok...ko..',
  '...o...o...',
] as const

export const DART = [
  '......gg.',
  '....gggg.',
  '..ggggggg',
  'yGggggggG',
  '..ggggggg',
  '....gggg.',
  '......gg.',
] as const
export const DART_PAL = { g: '#5fae5a', G: '#2f6b3a', y: '#f2c94c' }

export const POD = [
  '..ooo..',
  '.oyyyo.',
  'oyyWyyo',
  'oyWWWyo',
  'oyyWyyo',
  '.oyyyo.',
  '..ooo..',
] as const

export const ORB = [
  '.ccc.',
  'cwwwc',
  'cwwwc',
  'cwwwc',
  '.ccc.',
] as const
export const ORB_PAL = { c: '#6fe3ff', w: '#ffffff' }

/** 3x5 bitmap font: just the glyphs the HUD needs. */
export const FONT: Record<string, readonly string[]> = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '001', '001', '001'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  S: ['111', '100', '111', '001', '111'],
  C: ['111', '100', '100', '100', '111'],
  O: ['111', '101', '101', '101', '111'],
  R: ['110', '101', '110', '101', '101'],
  E: ['111', '100', '110', '100', '111'],
  A: ['010', '101', '111', '101', '101'],
  L: ['100', '100', '100', '100', '111'],
  W: ['101', '101', '101', '111', '101'],
  V: ['101', '101', '101', '101', '010'],
  ' ': ['000', '000', '000', '000', '000'],
}