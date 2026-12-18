import { HOR, POSTS, REV_SEGMENTS, type Frame } from './script'

/** Flat-vector pseudo-3D world. Colours are attributes; elements tagged data-r are updated by paint(). */
const C = {
  sky: ['#2a3ca8', '#4b3fa8', '#7a3fa0', '#b04a9c', '#e8707e', '#f2a54a', '#f2c94c'],
  sun: '#f2c94c', sunCut: '#d9608a', mtnFar: '#6a3fa0', mtnNear: '#3a2a78',
  grassA: '#2f7d4f', grassB: '#3a9a5f', roadA: '#4a4f63', roadB: '#555b72', dash: '#e9eefc', red: '#d9534f', white: '#f4f1ea',
  ink: '#14402a',
}
const FONT = 'Funnel Display, system-ui, sans-serif'

function Car({ body, cabin }: { body: string; cabin: string }) {
  return (
    <g>
      <ellipse cx="0" cy="0.5" rx="15" ry="2.4" fill="#000" opacity="0.28" />
      <rect x="-14" y="-5.5" width="5" height="5.5" rx="1.3" fill="#14131f" />
      <rect x="9" y="-5.5" width="5" height="5.5" rx="1.3" fill="#14131f" />
      <path d="M-13.5 -4 L-12 -11 L12 -11 L13.5 -4 Z" fill={body} />
      <path d="M-9.5 -11 L-7 -16 L7 -16 L9.5 -11 Z" fill={cabin} />
      <path d="M-7.6 -11.4 L-6 -15 L6 -15 L7.6 -11.4 Z" fill="#14202a" />
      <path d="M-6 -14.4 L-4.6 -14.4 L-6.2 -11.8 L-7 -11.8 Z" fill="#fff" opacity="0.25" />
      <rect x="-12.6" y="-9.2" width="6.4" height="2.6" rx="0.8" fill="#ff6b6b" />
      <rect x="6.2" y="-9.2" width="6.4" height="2.6" rx="0.8" fill="#ff6b6b" />
      <rect x="-2.6" y="-8" width="5.2" height="2.4" rx="0.5" fill="#f4f1ea" />
      <rect x="-12" y="-18.6" width="24" height="2" rx="0.8" fill="#f2c94c" />
      <rect x="-9" y="-16.8" width="1.4" height="2" fill="#f2c94c" />
      <rect x="7.6" y="-16.8" width="1.4" height="2" fill="#f2c94c" />
    </g>
  )
}

function Repeat({ id, P, children, transform }: { id: string; P: number; transform: string; children: React.ReactNode }) {
  const copies: number[] = []
  for (let i = -1; i <= Math.ceil(160 / P) + 1; i++) copies.push(i)
  return (
    <g data-r={id} transform={transform}>
      {copies.map((i) => (
        <g key={i} transform={`translate(${i * P} 0)`}>
          {children}
        </g>
      ))}
    </g>
  )
}

export function RacerView({ initial }: { initial: Frame }) {
  const f = initial
  const band = HOR / C.sky.length
  return (
    <svg className="wi-r-svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" shapeRendering="geometricPrecision">
      {C.sky.map((c, i) => (
        <rect key={c} x="0" y={i * band} width="160" height={band + 0.3} fill={c} />
      ))}
      <g data-r="sun" transform={f.sun}>
        <circle cx="80" cy={HOR} r="17" fill={C.sun} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="62" y={HOR - 10 + i * 3.4} width="36" height={0.8 + i * 0.5} fill={C.sunCut} />
        ))}
      </g>
      <Repeat id="mtnFar" P={160} transform={f.mtnFar}>
        <path d={`M0 ${HOR}L20 28L40 38L60 22L84 ${HOR}L104 30L126 ${HOR}L146 26L160 ${HOR}Z`} fill={C.mtnFar} />
      </Repeat>
      <Repeat id="mtnNear" P={160} transform={f.mtnNear}>
        <path d={`M0 ${HOR}L30 32L50 ${HOR}L90 30L120 ${HOR}L145 33L160 ${HOR}Z`} fill={C.mtnNear} />
      </Repeat>

      <rect x="0" y={HOR} width="160" height={90 - HOR} fill={C.grassA} />
      <path data-r="grassB" d={f.d.grassB} fill={C.grassB} />
      <path data-r="grassA" d={f.d.grassA} fill={C.grassA} />
      <path data-r="roadBase" d={f.roadBase} fill={C.roadA} />
      <path data-r="roadA" d={f.d.roadA} fill={C.roadA} />
      <path data-r="roadB" d={f.d.roadB} fill={C.roadB} />
      <path data-r="rumR" d={f.d.rumR} fill={C.red} />
      <path data-r="rumW" d={f.d.rumW} fill={C.white} />
      <path data-r="dash" d={f.d.dash} fill={C.dash} />

      {Array.from({ length: POSTS }, (_, k) => (
        <g key={k} data-r="post" transform={f.posts[k].transform} opacity={f.posts[k].opacity}>
          <rect x="-0.6" y="-16" width="1.2" height="16" fill="#2b2a3a" />
          <circle cx="0" cy="-17" r="3.4" fill="#ff7fb0" opacity="0.3" />
          <circle cx="0" cy="-17" r="1.7" fill="#ffd6e6" />
        </g>
      ))}

      <g data-r="rival" transform={f.rival.transform} opacity={f.rival.opacity}>
        <Car body="#2a7bd9" cabin="#1c4f9a" />
      </g>
      <g data-r="player" transform={f.player}>
        <Car body={C.red} cabin="#a83a38" />
      </g>

      <g data-r="whoosh" opacity={f.whoosh} stroke="#fff" strokeWidth="0.7" strokeLinecap="round" fill="none">
        {[[4, 48, 30], [10, 58, 34], [2, 68, 36], [8, 78, 30], [130, 50, 28], [124, 60, 34], [136, 70, 24], [126, 80, 32]].map(([x, y, l]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}h${l}`} />
        ))}
      </g>

      {/* HUD */}
      <rect x="4" y="4" width="30" height="8" rx="2.4" fill="#05071a" opacity="0.6" />
      <text x="8" y="9.6" fontSize="4.6" fontWeight="800" letterSpacing="0.5" fill="#fff" fontFamily={FONT}>{f.lap}</text>
      <g data-r="place" transform={f.placeTransform}>
        <text textAnchor="end" x="0" y="0" fontSize="10" fontWeight="800" fill={C.sun} stroke="#05071a" strokeWidth="1.6" strokeLinejoin="round" fontFamily={FONT}>{f.place}</text>
        <text textAnchor="end" x="0" y="0" fontSize="10" fontWeight="800" fill={C.sun} fontFamily={FONT}>{f.place}</text>
      </g>
      <rect x="112" y="74" width="44" height="13" rx="3" fill="#05071a" opacity="0.6" />
      <text data-r="kmh" x="132" y="82.6" textAnchor="end" fontSize="8" fontWeight="800" fill="#fff" fontFamily={FONT}>{f.kmh}</text>
      <text x="134" y="82.6" fontSize="3.6" fontWeight="700" letterSpacing="0.4" fill="#fff" opacity="0.7" fontFamily={FONT}>KM/H</text>
      {Array.from({ length: REV_SEGMENTS }, (_, i) => (
        <rect key={i} data-r="rev" x={115 + i * 4} y="84.2" width="3" height="1.6" rx="0.5" fill={f.rev[i]} />
      ))}

      <g data-r="banner" transform={f.banner.transform} opacity={f.banner.opacity}>
        <text textAnchor="middle" y="4" fontSize="12" fontWeight="800" letterSpacing="0.4" fill="#05071a" stroke="#05071a" strokeWidth="2.4" strokeLinejoin="round" fontFamily={FONT}>OVERTAKE!</text>
        <text textAnchor="middle" y="4" fontSize="12" fontWeight="800" letterSpacing="0.4" fill={C.sun} fontFamily={FONT}>OVERTAKE!</text>
      </g>
    </svg>
  )
}