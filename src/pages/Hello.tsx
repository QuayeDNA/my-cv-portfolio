import { HelloHero } from '@/components/hero/HelloHero'
import { ThatsMeArrow } from '@/components/ThatsMeArrow'
import { WhatIDo } from '@/components/WhatIDo'

export function Hello() {
  return (
    <section id="hello" className="pg on relative flex flex-col" aria-label="Hello">
      <div className="relative">
        <HelloHero arrow={<ThatsMeArrow />} scroller="#sheet" />
      </div>

      <div className="mx-auto mt-6 mb-14 w-full max-w-360 sm:mb-16 lg:mb-24">
        <WhatIDo scroller="#sheet" />
      </div>
    </section>
  )
}
