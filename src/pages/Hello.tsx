import { ThatsMeArrow } from '@/components/ThatsMeArrow'
import { WhatIDo } from '@/components/WhatIDo'

export function Hello() {
  return (
    <section id="hello" className="pg on relative flex flex-col" aria-label="Hello">
      <div className="relative z-1 mx-auto grid w-full max-w-360 grid-cols-[auto_minmax(0,4.8em)] items-start justify-center text-[clamp(1.3rem,6.8vw,2.4rem)] lg:grid-cols-[auto_6.4em_minmax(0,22.5rem)] lg:grid-rows-[auto_auto] lg:text-[clamp(1.7rem,3.8vw,3.2rem)]">
        <p className="col-start-1 row-start-1 m-0 flex min-w-0 flex-wrap items-baseline gap-x-3 p-0 font-display font-semibold leading-[1.1] tracking-[-0.01em] animate-[up_0.8s_var(--e)_backwards]">
          <span>Hi, I&rsquo;m</span>
          <span className="font-hand text-[1.25em] leading-[1.2]">Dave</span>
        </p>

        <div className="relative col-start-2 row-start-1 h-[5em] text-white/92 lg:h-[2.5em]" aria-hidden="true">
          <ThatsMeArrow />
          <span className="absolute bottom-[2em] left-1 origin-bottom-left -rotate-3 font-hand leading-none whitespace-nowrap opacity-0 text-[clamp(1rem,1.5vw,1.25rem)] animate-[arrow-fade_0.4s_ease-out_calc(var(--arrow-delay,0.4s)+1.1s)_forwards] motion-reduce:animate-none motion-reduce:opacity-100 sm:left-4 lg:top-[84%] lg:right-7 lg:bottom-auto lg:left-auto lg:origin-top-right">
            That&rsquo;s me
          </span>
        </div>

        <figure className="relative col-span-2 row-start-2 m-0 mx-auto w-full max-w-[320px] -rotate-2 self-start bg-[#f8f4ea] p-3 text-[17px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:max-w-85 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-90">
          <span aria-hidden="true" className="absolute -top-3 left-1/2 z-1 h-7 w-28 -translate-x-1/2 -rotate-3 bg-amber-100/70 shadow-sm" />
          <div className="relative aspect-4/5 overflow-hidden ring-1 ring-black/10">
            <img
              src="/shots/dave.jpg"
              alt="Portrait of David Quaye"
              className="absolute inset-0 h-full w-full object-cover object-[50%_18%] grayscale contrast-[1.06]"
              draggable="false"
            />
          </div>
          <figcaption className="pt-2 text-center font-hand text-[1.25em] leading-[1.2] text-[#2b2118]">David Quaye</figcaption>
        </figure>

        <div className="col-span-2 row-start-3 mt-8 animate-[up_0.8s_var(--e)_0.2s_backwards] lg:col-span-2 lg:col-start-1 lg:row-span-1 lg:row-start-2 lg:mt-8">
          <p className="m-0 font-display text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
            Code it. Draw it. Play it.
          </p>
          <p className="mt-2 max-w-[36ch] text-[clamp(0.95rem,1.15vw,1.1rem)] font-medium leading-normal text-bone/80">
            Software, graphics, and games &mdash; designed and built end to end.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 mb-14 w-full max-w-360 sm:mt-20 sm:mb-16 lg:mt-24 lg:mb-24">
        <WhatIDo scroller="#sheet" />
      </div>
    </section>
  )
}
