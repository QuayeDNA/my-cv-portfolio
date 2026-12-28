import type { GameStatus } from '@/data/games'

export function StatusChip({ status }: { status: GameStatus }) {
  const ideation = status === 'In ideation'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-display text-[11px] font-semibold uppercase leading-none tracking-[0.16em] ${
        ideation
          ? 'border-[#f2c94c] bg-[#f2c94c]/10 text-[#f2c94c]'
          : 'border-bone bg-bone text-ink'
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${ideation ? 'bg-[#f2c94c]' : 'bg-ink'}`}
      />
      {status}
    </span>
  )
}
