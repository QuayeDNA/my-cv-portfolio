/** The only canvas surface the shooter needs. Keeping it this small lets us render frames in tests too. */
export interface Pen {
  fillStyle: string | CanvasGradient | CanvasPattern
  fillRect(x: number, y: number, w: number, h: number): void
}

export const W = 160
export const H = 90

export function rect(p: Pen, x: number, y: number, w: number, h: number, color: string) {
  p.fillStyle = color
  p.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
}

/** Draws a sprite given as rows of palette characters ('.' is transparent). Same-colour runs are merged. */
export function blit(p: Pen, sprite: readonly string[], pal: Record<string, string>, x: number, y: number) {
  const ox = Math.round(x)
  const oy = Math.round(y)
  sprite.forEach((row, r) => {
    let c = 0
    while (c < row.length) {
      const ch = row[c]
      if (ch === '.') {
        c++
        continue
      }
      let end = c
      while (end + 1 < row.length && row[end + 1] === ch) end++
      p.fillStyle = pal[ch] ?? '#f0f'
      p.fillRect(ox + c, oy + r, end - c + 1, 1)
      c = end + 1
    }
  })
}