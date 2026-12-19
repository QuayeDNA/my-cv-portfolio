/** Small pure easing helpers shared by the design and software scene scripts. */

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

export const lerp = (a: number, b: number, x: number) => a + (b - a) * clamp01(x)

export const range = (t: number, a: number, b: number) => clamp01((t - a) / (b - a))

export const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3)

export const easeInOut = (x: number) => {
  const u = clamp01(x)
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2
}

export const backOut = (x: number) => {
  const c = 1.7
  const u = clamp01(x) - 1
  return 1 + (c + 1) * u * u * u + c * u * u
}

/** Seeded generator so scripts never use Math.random (identical loop every time). */
export function seeded(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 0x100000000
  }
}
