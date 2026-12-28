import { GAMES_COPY } from '@/data/games'

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
      <path
        d="M4 12 L12 4 M6 4 H12 V10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function UiShowcase() {
  const ui = GAMES_COPY.ui
  const labels = ui.specimenLabels

  return (
    <section
      aria-labelledby="ui-title"
      className="mt-20 border-t border-bone/20 pt-10 sm:mt-28 sm:pt-14"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="min-w-0 max-w-2xl">
          <h2
            id="ui-title"
            className="text-balance font-display text-3xl font-bold tracking-[-0.03em] text-bone sm:text-4xl"
          >
            {ui.title}
          </h2>
          <p className="mt-3 max-w-[36rem] text-[0.975rem] leading-[1.65] text-bone/80">
            {ui.body}
          </p>
        </div>

        <a
          href={ui.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${ui.ctaLabel} (opens in a new tab)`}
          className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#f2c94c] px-4 py-2.5 font-display text-[0.9rem] font-semibold text-ink outline-none transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#f7d46a] focus-visible:ring-2 focus-visible:ring-bone focus-visible:ring-offset-4 focus-visible:ring-offset-ledger motion-reduce:transition-none"
        >
          <span>{ui.ctaLabel}</span>
          <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
            <Arrow />
          </span>
        </a>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex h-44 flex-col rounded-2xl border border-bone/15 bg-[#174737]/70 p-4 shadow-[inset_0_1px_0_rgba(241,237,226,0.08)]">
          <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/55">
            {ui.specimens[0]}
          </p>
          <div
            aria-hidden="true"
            className="mt-3 flex flex-1 flex-col justify-center gap-3"
          >
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-bone/50">
              {labels.hp}
            </span>
            <span className="flex gap-1">
              {Array.from({ length: 10 }, (_, index) => (
                <span
                  key={index}
                  className={`h-3 flex-1 rounded-[2px] ${
                    index < 8 ? 'bg-[#f2c94c]' : 'bg-bone/15'
                  }`}
                />
              ))}
            </span>
          </div>
        </div>

        <div className="flex h-44 flex-col rounded-2xl border border-bone/15 bg-[#174737]/70 p-4 shadow-[inset_0_1px_0_rgba(241,237,226,0.08)]">
          <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/55">
            {ui.specimens[1]}
          </p>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 grid w-full max-w-[9.5rem] flex-1 grid-cols-3 content-center gap-2"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <span
                key={index}
                className="grid aspect-square place-items-center rounded-lg border border-bone/20 bg-bone/[0.06]"
              >
                <span
                  className={`block size-3.5 ${
                    index % 3 === 0
                      ? 'rounded-full bg-[#7fe3d4]/80'
                      : index % 3 === 1
                        ? 'rotate-45 rounded-[2px] bg-[#f2c94c]'
                        : 'rounded-sm border border-bone/50'
                  }`}
                />
              </span>
            ))}
          </div>
        </div>

        <div className="flex h-44 flex-col rounded-2xl border border-bone/15 bg-[#174737]/70 p-4 shadow-[inset_0_1px_0_rgba(241,237,226,0.08)]">
          <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/55">
            {ui.specimens[2]}
          </p>
          <div aria-hidden="true" className="mt-5 flex flex-1 flex-col justify-center">
            <span className="relative block rounded-xl border border-bone/25 bg-bone/[0.08] p-3 pt-4">
              <span className="absolute -top-2.5 left-3 rounded-md bg-[#f2c94c] px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-wider text-ink">
                {labels.name}
              </span>
              <span className="block h-1.5 w-[88%] rounded-full bg-bone/35" />
              <span className="mt-2 block h-1.5 w-[64%] rounded-full bg-bone/20" />
              <span className="mt-2 block h-1.5 w-[42%] rounded-full bg-bone/15" />
            </span>
          </div>
        </div>

        <div className="flex h-44 flex-col rounded-2xl border border-bone/15 bg-[#174737]/70 p-4 shadow-[inset_0_1px_0_rgba(241,237,226,0.08)]">
          <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/55">
            {ui.specimens[3]}
          </p>
          <div aria-hidden="true" className="mt-3 flex flex-1 flex-col justify-center gap-2">
            <span className="rounded-lg bg-[#f2c94c] px-3 py-2 text-center font-display text-[11px] font-semibold text-ink">
              {labels.primary}
            </span>
            <span className="rounded-lg border border-bone/40 px-3 py-2 text-center font-display text-[11px] font-semibold text-bone">
              {labels.secondary}
            </span>
            <span className="rounded-lg border border-bone/10 bg-bone/[0.04] px-3 py-2 text-center font-display text-[11px] font-semibold text-bone/25">
              {labels.disabled}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
