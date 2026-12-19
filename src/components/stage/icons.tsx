/** Tiny pixel-style icons for the scene tabs and the collapsed-slab pictogram (currentColor). */
const P: Record<string, string> = {
  shooter: 'M1 3h8v1H1zM3 2h5v3H3zM4 0h2v2H4zm0 5h2v2H4zM9 3h3v1H9z',
  platformer: 'M3 0h6v5H3zM0 6h12v1H0z',
  racer: 'M3 0h6l1 3h2v3H0V3h2zM1 5h2v2H1zm8 0h2v2H9z',
  identity: 'M4 0h4v1h1v1h1v3H9v1H8v1H4V6H3V5H2V2h1V1h1zM5 2v3h2V2z',
  social: 'M3 0h6v7H3zM4 1v5h4V1zM5 3h2v1H5z',
  print: 'M3 0h6v7H3zM4 1h4v1H4zM4 3h4v1H4zM4 5h3v1H4z',
  web: 'M1 0h10v7H1zM2 2v4h8V2z',
  mobile: 'M3 0h6v7H3zM4 1v4h4V1zM5 5.5h2v1H5z',
  desktop: 'M1 0h10v5H1zM2 1v3h8V1zM4 6h4v1H4z',
}

export function SceneIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 12 7" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <path fill="currentColor" fillRule="evenodd" d={P[id] ?? P.web} />
    </svg>
  )
}