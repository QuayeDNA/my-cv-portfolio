import { HelloHero } from '@/components/hero/HelloHero'
import { ThatsMeArrow } from '@/components/ThatsMeArrow'
import { WhatIDo } from '@/components/WhatIDo'

export function Hello() {
  return (
    <section id="hello" className="pg on relative flex flex-col" aria-label="Hello">
      <div className="pg-shell hello-shell">
        <div className="relative">
          <HelloHero arrow={<ThatsMeArrow />} scroller="#sheet" />
        </div>

        <div className="hello-do">
          <WhatIDo scroller="#sheet" />
        </div>
      </div>
    </section>
  )
}
