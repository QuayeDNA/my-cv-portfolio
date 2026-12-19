/**
 * Camera maths for the design strip. Artboards are laid out in a flex row inside `.wi-d-strip`;
 * the camera shows one at a time by translating the strip so that artboard's centre sits in the
 * middle of the viewport. Pure DOM measurement (no React state) so the transition can reuse it.
 */
export function artboardX(strip: HTMLElement, view: HTMLElement, index: number): number {
  const art = strip.children[index] as HTMLElement | undefined
  if (!art) return 0
  return view.clientWidth / 2 - (art.offsetLeft + art.offsetWidth / 2)
}
