import { COINS, FLAG_X, GROUND, PIT, type Frame } from './script'

/**
 * Flat-vector world. Colours are attributes (not CSS) so the drawing is self-contained.
 * Elements tagged data-r are moved every frame by paint(); everything else is static.
 */
const C = {
  sky: '#a9dcf5', sun: '#f2c94c', far: '#8fd0b0', mid: '#5fb88a', crown: '#3f9b6a', trunk: '#7a4a2a',
  grass: '#5fae5a', dirt: '#2f7d4f', dirt2: '#256a42', pit: '#143a26',
  hero: '#f2c94c', heroShade: '#d9a82e', ink: '#14402a',
  blob: '#e46a8a', blobDark: '#a83e5e', flag: '#d9534f', pole: '#f4f1ea',
}
const PIT_FLOOR = 90

function Repeat({ id, P, children }: { id: string; P: number; children: React.ReactNode }) {
  const copies: number[] = []
  for (let i = -1; i <= Math.ceil(160 / P) + 1; i++) copies.push(i)
  return (
    <g data-r={id}>
      {copies.map((i) => (
        <g key={i} transform={`translate(${i * P} 0)`}>
          {children}
        </g>
      ))}
    </g>
  )
}

const Coin = () => (
  <g>
    <circle r="3.4" fill="#d9a82e" />
    <circle r="2.6" fill="#f2c94c" />
    <rect x="-0.5" y="-1.8" width="1" height="3.6" rx="0.5" fill="#fff6c4" />
  </g>
)

export function PlatformerView({ initial }: { initial: Frame }) {
  const f = initial
  return (
    <svg className="wi-p-svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" shapeRendering="geometricPrecision">
      <rect width="160" height="90" fill={C.sky} />
      <g data-r="sun" transform={f.sun}>
        <circle cx="128" cy="18" r="13" fill={C.sun} opacity="0.25" />
        <circle cx="128" cy="18" r="8" fill={C.sun} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x="127" y="1.5" width="2" height="5" rx="1" fill={C.sun} transform={`rotate(${i * 45} 128 18)`} />
        ))}
      </g>

      <Repeat id="clouds" P={200}>
        {[[18, 20, 1], [92, 12, 0.8], [150, 28, 1.1]].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff">
            <rect x="-10" y="0" width="22" height="6" rx="3" />
            <circle cx="-3" cy="0" r="5" />
            <circle cx="4" cy="-1" r="6" />
          </g>
        ))}
      </Repeat>

      <Repeat id="far" P={160}>
        <g fill={C.far}>
          <ellipse cx="30" cy="74" rx="36" ry="30" />
          <ellipse cx="96" cy="74" rx="42" ry="40" />
          <ellipse cx="146" cy="74" rx="30" ry="24" />
        </g>
      </Repeat>
      <Repeat id="mid" P={120}>
        <g fill={C.mid}>
          <ellipse cx="24" cy="76" rx="28" ry="20" />
          <ellipse cx="82" cy="76" rx="34" ry="28" />
        </g>
      </Repeat>
      <Repeat id="trees" P={140}>
        {[28, 96].map((x) => (
          <g key={x}>
            <rect x={x - 1.5} y="58" width="3" height="16" fill={C.trunk} />
            <circle cx={x} cy="54" r="10" fill={C.crown} />
            <circle cx={x - 5} cy="58" r="6" fill={C.crown} />
            <circle cx={x + 5} cy="58" r="6" fill={C.crown} />
          </g>
        ))}
      </Repeat>

      <g data-r="world" transform={f.world}>
        {/* ground, with a pit */}
        <rect x="-80" y={GROUND} width={PIT.from + 80} height="20" fill={C.dirt} />
        <rect x={PIT.to} y={GROUND} width="620" height="20" fill={C.dirt} />
        <rect x={PIT.from} y={GROUND + 3} width={PIT.to - PIT.from} height={PIT_FLOOR - (GROUND + 3)} fill={C.pit} />
        <rect x="-80" y={GROUND + 9} width={PIT.from + 80} height="3" fill={C.dirt2} />
        <rect x={PIT.to} y={GROUND + 9} width="620" height="3" fill={C.dirt2} />
        <rect x="-80" y={GROUND} width={PIT.from + 80} height="3.5" fill={C.grass} />
        <rect x={PIT.to} y={GROUND} width="620" height="3.5" fill={C.grass} />
        {[...Array(26)].map((_, i) => {
          const x = i * 22 + 8
          return x > PIT.from - 4 && x < PIT.to + 2 ? null : <path key={i} d={`M${x} ${GROUND} l2 -4 l2 4z`} fill={C.grass} />
        })}
        {[-1, 0, 1].map((i) => {
          const x = (PIT.from + PIT.to) / 2 + i * 7
          return <path key={i} d={`M${x - 2} ${PIT_FLOOR} l2 -5 l2 5z`} fill="#e9eefc" />
        })}

        {/* flag */}
        <rect x={FLAG_X - 0.75} y={GROUND - 28} width="1.5" height="28" fill={C.pole} />
        <circle cx={FLAG_X} cy={GROUND - 28.5} r="1.6" fill={C.sun} />
        <g data-r="flagCloth" transform={f.flagCloth}>
          <path d={`M${FLAG_X + 0.75} ${GROUND - 27} l10 4.5 l-10 4.5z`} fill={C.flag} />
        </g>
        {f.burst.map((b, i) => (
          <circle key={i} data-r="burst" cx={b.cx} cy={b.cy} r="1.2" fill={C.sun} opacity={b.opacity} />
        ))}

        {/* blob */}
        <g data-r="blob" transform={f.blob.transform} opacity={f.blob.opacity}>
          <path d="M-6 0 a6 7 0 0 1 12 0z" fill={C.blob} />
          <rect x="-6" y="-1.6" width="12" height="1.6" fill={C.blobDark} />
          <circle cx="-2.2" cy="-3.6" r="1.5" fill="#fff" />
          <circle cx="2.2" cy="-3.6" r="1.5" fill="#fff" />
          <circle cx="-2.6" cy="-3.4" r="0.7" fill={C.ink} />
          <circle cx="1.8" cy="-3.4" r="0.7" fill={C.ink} />
        </g>
        {f.puff.map((p, i) => (
          <circle key={i} data-r="puff" cx={p.cx} cy={p.cy} r={p.r} fill="#fff" opacity={p.opacity} />
        ))}

        {COINS.map((_, i) => (
          <g key={i} data-r="coin" transform={f.coins[i].transform} opacity={f.coins[i].opacity}>
            <Coin />
          </g>
        ))}
      </g>

      {/* hero (origin = centre of the feet, so squash and stretch anchor to the ground) */}
      <g data-r="hero" transform={f.hero}>
        <path d="M-1 -12 l1 -3.5 l1 3.5z" fill={C.heroShade} />
        <rect x="-6" y="-12" width="12" height="12" rx="3" fill={C.hero} />
        <rect x="-6" y="-4" width="12" height="4" rx="2" fill={C.heroShade} />
        <ellipse cx="-1.8" cy="-7.4" rx="1.8" ry="2.4" fill="#fff" />
        <ellipse cx="3" cy="-7.4" rx="1.8" ry="2.4" fill="#fff" />
        <circle cx="-1" cy="-7" r="1" fill={C.ink} />
        <circle cx="3.8" cy="-7" r="1" fill={C.ink} />
        <g data-r="feetL" transform={f.feetL}>
          <rect x="-5" y="-1" width="4" height="2.4" rx="1.2" fill="#7a4a0a" />
        </g>
        <g data-r="feetR" transform={f.feetR}>
          <rect x="1" y="-1" width="4" height="2.4" rx="1.2" fill="#7a4a0a" />
        </g>
      </g>

      {/* HUD */}
      <circle cx="8" cy="7.5" r="3.2" fill="#d9a82e" />
      <circle cx="8" cy="7.5" r="2.4" fill="#f2c94c" />
      <g data-r="counter" transform={f.counter}>
        <text data-r="count" x="0" y="0" fontSize="7.5" fontWeight="800" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">
          {`×${String(f.coinCount).padStart(2, '0')}`}
        </text>
      </g>
      <text x="80" y="10.5" textAnchor="middle" fontSize="5.4" fontWeight="700" letterSpacing="0.6" fill={C.ink} opacity="0.7" fontFamily="Funnel Display, system-ui, sans-serif">
        WORLD 1-1
      </text>
      <g data-r="banner" transform={f.banner.transform} opacity={f.banner.opacity}>
        <text textAnchor="middle" y="4" fontSize="12" fontWeight="800" letterSpacing="0.4" fill={C.ink} stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" fontFamily="Funnel Display, system-ui, sans-serif">
          CHECKPOINT!
        </text>
        <text textAnchor="middle" y="4" fontSize="12" fontWeight="800" letterSpacing="0.4" fill={C.sun} fontFamily="Funnel Display, system-ui, sans-serif">
          CHECKPOINT!
        </text>
      </g>
    </svg>
  )
}