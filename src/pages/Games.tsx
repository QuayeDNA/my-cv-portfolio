import { Marquee } from '@/components/Marquee'
import { HubSection } from '@/components/games/HubSection'
import { Launcher } from '@/components/games/Launcher'
import { UiShowcase } from '@/components/games/UiShowcase'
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

export function Games() {
  const closing = GAMES_COPY.closing

  return (
    <section id="games" className="pg on p-0!">
      <div className="mx-auto w-full max-w-360 px-5 pb-4 pt-6 sm:px-8 sm:pt-8 lg:px-12">
        <div className="max-w-4xl">
          <p className="max-w-[36rem] origin-left -rotate-1 font-hand text-[clamp(1.05rem,2.1vw,1.45rem)] leading-snug text-[#f2c94c]">
            {GAMES_COPY.introNote}
          </p>
          <h1 className="mt-4 max-w-[16ch] text-balance font-display text-[clamp(2.6rem,6.4vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.045em] text-bone">
            {GAMES_COPY.heading}
          </h1>
        </div>

        <Launcher />
        <HubSection />
        <UiShowcase />
      </div>

      <div className="relative mt-16 h-48 overflow-hidden sm:mt-24 sm:h-56">
        <Marquee
          stock="#f2c94c"
          ink="#1b1722"
          text={closing.text}
          sep="+"
          shape="line"
          angle={-3}
          at="50%"
          size="clamp(2.8rem,4.8vw,3.8rem)"
          speed={70}
          reactive="boost"
          z={1}
        />
      </div>

      <div className="mx-auto flex w-full max-w-360 flex-col items-start gap-5 px-5 pb-16 pt-7 sm:px-8 sm:pb-20 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-12">
        <p className="max-w-[22ch] text-balance font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-bone">
          {closing.line}
        </p>
        <a
          href={closing.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${closing.linkLabel} (opens in a new tab)`}
          className="group inline-flex shrink-0 items-center gap-2 rounded-sm font-display text-[0.95rem] font-semibold text-[#f2c94c] outline-none focus-visible:ring-2 focus-visible:ring-[#f2c94c] focus-visible:ring-offset-4 focus-visible:ring-offset-ledger"
        >
          <span className="bg-linear-to-r from-[#f2c94c] to-[#f2c94c] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px] group-focus-visible:bg-[length:100%_2px] motion-reduce:transition-none">
            {closing.linkLabel}
          </span>
          <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
            <Arrow />
          </span>
        </a>
      </div>
    </section>
  )
}
