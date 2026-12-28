import { GAMES_COPY, type GameItem } from '@/data/games'

type TileProps = {
  item: GameItem
  active: boolean
  tabIndex: number
  onSelect: () => void
  buttonRef: (node: HTMLButtonElement | null) => void
}

function CartridgeMotif({ id }: { id: GameItem['id'] }) {
  if (id === 'irregulars') {
    return (
      <svg
        viewBox="0 0 64 64"
        className="h-14 w-14 text-[#7fe3d4] drop-shadow-[0_0_14px_rgba(105,228,220,0.45)]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 50 L16 29 L25 37 L31 13 L39 29 L50 10 L46 33 L55 43 L37 40 L28 55 L23 41 Z"
          fill="currentColor"
          fillOpacity=".22"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M31 13 L29 37 L37 40" stroke="currentColor" strokeWidth="1" opacity=".7" />
        <circle cx="40" cy="28" r="1.5" fill="#c4fffa" />
      </svg>
    )
  }

  if (id === 'abode') {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14 text-bone" fill="none" aria-hidden="true">
        <path
          d="M14 54 V10 H50 V54 H38 V30 H26 V54 Z"
          stroke="currentColor"
          strokeOpacity=".75"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M26 30 H38" stroke="#f2c94c" strokeWidth="2.4" />
        <rect x="12" y="8" width="40" height="48" stroke="currentColor" strokeOpacity=".2" strokeDasharray="3 4" />
        <circle cx="34" cy="40" r="1.4" fill="#f2c94c" />
      </svg>
    )
  }

  return (
    <span
      aria-hidden="true"
      className="relative block h-14 w-14 overflow-hidden rounded-lg border border-bone/20"
    >
      <span className="absolute inset-0 bg-[linear-gradient(135deg,#e4b13a_0%,#c68f1d_100%)]" />
      <span className="absolute inset-0 bg-[#343a40] [clip-path:polygon(62%_0,100%_0,100%_100%,38%_100%)]" />
      <span className="absolute inset-0 bg-[repeating-linear-gradient(115deg,rgba(255,255,255,0.07)_0_1px,transparent_1px_7px)]" />
      <span className="absolute left-0 top-1/2 block h-px w-full rotate-[25deg] bg-[#f2c94c]/80" />
    </span>
  )
}

function UiTileMotif() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-3 bottom-11 top-3 -rotate-2 overflow-hidden rounded-lg border border-bone/50 bg-bone p-2.5 text-ink shadow-[0_12px_24px_-12px_rgba(0,0,0,0.65)]"
    >
      <span className="flex items-center justify-between">
        <span className="flex gap-1">
          <span className="size-1.5 rounded-full bg-folder" />
          <span className="size-1.5 rounded-full bg-ink/20" />
          <span className="size-1.5 rounded-full bg-ink/10" />
        </span>
        <span className="h-1 w-8 rounded-full bg-ink/15" />
      </span>
      <span className="mt-2.5 flex gap-1">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-[2px] ${i < 4 ? 'bg-folder' : 'bg-ink/15'}`}
          />
        ))}
      </span>
      <span className="mt-2 flex gap-1">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className={`grid h-3.5 flex-1 place-items-center rounded-[3px] border border-ink/20 ${
              i === 1 ? 'bg-folder/30' : 'bg-ink/[0.03]'
            }`}
          >
            <span
              className={`block size-1.5 ${
                i % 3 === 0 ? 'rounded-full bg-ledger' : i % 3 === 1 ? 'rotate-45 bg-folder' : 'rounded-sm border border-ink/40'
              }`}
            />
          </span>
        ))}
      </span>
      <span className="relative mt-2.5 block rounded-md border border-ink/25 p-2 pt-2.5">
        <span className="absolute -top-1.5 left-1.5 h-2.5 w-8 rounded-[3px] bg-folder" />
        <span className="block h-1 w-[86%] rounded-full bg-ink/25" />
        <span className="mt-1.5 block h-1 w-[58%] rounded-full bg-ink/15" />
      </span>
    </span>
  )
}

function TileLabel({ item, tone }: { item: GameItem; tone: 'light' | 'dark' }) {
  const light = tone === 'light'

  return (
    <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-0.5 px-2.5 pb-2.5">
      <span
        className={`block font-display text-[12px] font-semibold leading-[1.1] tracking-[-0.01em] ${
          light ? 'text-bone' : 'text-ink'
        }`}
      >
        {item.title}
      </span>
      <span
        className={`block truncate font-display text-[8px] font-semibold uppercase leading-tight tracking-[0.18em] ${
          light ? 'text-bone/65' : 'text-ink/55'
        }`}
      >
        {item.status}
      </span>
    </span>
  )
}

export function Tile({ item, active, tabIndex, onSelect, buttonRef }: TileProps) {
  const base =
    'group relative block shrink-0 snap-center rounded-xl text-left outline-none transition-[transform,opacity,box-shadow] duration-300 ease-paper focus-visible:ring-2 focus-visible:ring-[#f2c94c] motion-reduce:transition-none data-[active=true]:z-10 data-[active=true]:-translate-y-2 data-[active=true]:scale-110 data-[active=true]:shadow-[0_22px_38px_-20px_rgba(0,0,0,0.65)] data-[active=true]:ring-2 data-[active=true]:ring-amber-300 motion-safe:data-[active=true]:animate-games-float'
  const idle = active ? '' : 'opacity-80 hover:-translate-y-0.5 hover:opacity-100'
  const size =
    item.kind === 'game'
      ? 'aspect-[3/4] w-36 sm:w-40'
      : item.kind === 'hub'
        ? 'aspect-square w-36'
        : 'aspect-[4/5] w-36'

  const shared = {
    ref: buttonRef,
    type: 'button' as const,
    role: 'tab' as const,
    id: `game-tab-${item.id}`,
    'aria-selected': active,
    'aria-controls': 'games-stage',
    'aria-label': `${item.title}, ${item.status}`,
    tabIndex,
    'data-active': active ? 'true' : 'false',
    onClick: onSelect,
    className: `${base} ${idle} ${size}`,
  }

  if (item.kind === 'game') {
    return (
      <button {...shared}>
        <span className="absolute inset-0 overflow-hidden rounded-[10px] bg-[#12382f] [clip-path:polygon(0_0,calc(100%_-_1.15rem)_0,100%_1.15rem,100%_100%,0_100%)]">
          <span className="absolute inset-0 bg-[linear-gradient(to_right,rgba(241,237,226,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(241,237,226,0.1)_1px,transparent_1px)] bg-[size:14px_14px]" />
          <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_32%_34%,rgba(255,255,255,0.18)_0%,transparent_52%)]" />
          <span className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/80" />
          <span
            aria-hidden="true"
            className="absolute left-2.5 top-2.5 flex gap-1"
          >
            <span className="size-1 rounded-full bg-bone/35" />
            <span className="size-1 rounded-full bg-bone/20" />
          </span>
          <span className="absolute inset-0 grid place-items-center pb-9">
            <CartridgeMotif id={item.id} />
          </span>
          <span
            data-stamp
            className="absolute right-2 top-7 rotate-3 rounded-[2px] border border-dashed border-bone/55 px-1 py-0.5 font-display text-[6.5px] font-semibold uppercase leading-none tracking-[0.16em] text-bone/70"
          >
            {GAMES_COPY.tileStamp}
          </span>
          <TileLabel item={item} tone="light" />
        </span>
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-bone/65"
          viewBox="0 0 100 133"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0.5 0.5 H82 L99.5 18 V132.5 H0.5 Z"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </button>
    )
  }

  if (item.kind === 'hub') {
    return (
      <button {...shared}>
        <span className="absolute inset-0 overflow-hidden rounded-[1.9rem] border border-bone/60 bg-linear-to-br from-bone via-[#f4efe4] to-[#c8c1b2] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-18px_24px_-20px_rgba(27,23,34,0.25)]">
          <span
            aria-hidden="true"
            className="absolute -left-6 -top-8 size-24 rounded-full bg-white/70 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/55 to-transparent"
          />
          <span className="absolute inset-0 grid place-items-center pb-9">
            <svg
              viewBox="0 0 80 64"
              className="h-16 w-20"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#1b1722" strokeOpacity=".5" strokeWidth="1.4" strokeLinecap="round">
                <path d="M18 12 C32 12 32 32 44 32" />
                <path d="M18 32 H44" />
                <path d="M18 52 C32 52 32 32 44 32" />
              </g>
              <circle cx="14" cy="12" r="5" fill="#d9a21b" />
              <circle cx="14" cy="32" r="4.5" fill="#1b1722" />
              <circle cx="14" cy="52" r="5" fill="#2e6b4f" />
              <circle cx="54" cy="32" r="16" fill="#1b1722" />
              <circle cx="54" cy="32" r="8" fill="#f2c94c" fillOpacity=".9" />
              <path d="M54 24 V40 M46 32 H62" stroke="#1b1722" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </span>
          <TileLabel item={item} tone="dark" />
        </span>
      </button>
    )
  }

  return (
    <button {...shared}>
      <span className="absolute inset-0 overflow-hidden rounded-[1.1rem] border border-bone/25 bg-[#132e27]">
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(255,255,255,0.14)_0%,transparent_55%)]" />
        <span className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 to-transparent" />
        <UiTileMotif />
        <TileLabel item={item} tone="light" />
      </span>
    </button>
  )
}
