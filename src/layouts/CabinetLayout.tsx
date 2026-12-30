import { useCallback, useLayoutEffect, useRef } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { isHandheld, prefersReduced } from '@/hooks/motion'
import { useNav } from '@/lib/nav'
import { SECTIONS, sectionIndex } from '@/lib/sections'
import type { SectionContent } from '@/lib/sections'

export function CabinetLayout({ content }: { content: SectionContent }) {
  const { active, navigateTo } = useNav()
  const activeIndex = sectionIndex(active)
  const section = SECTIONS[activeIndex]
  const sheetRef = useRef<HTMLElement>(null)
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const lenisRef = useRef<Lenis | null>(null)

  useLayoutEffect(() => {
    const sheet = sheetRef.current
    // Lenis only smooths wheel input; touch scrolling is already native, so don't run its loop on handhelds.
    if (!sheet || prefersReduced() || isHandheld()) return
    gsap.registerPlugin(ScrollTrigger)
    const lenis = new Lenis({
      wrapper: sheet,
      content: sheet,
      lerp: 0.09,
      smoothWheel: true,
      allowNestedScroll: true,
      naiveDimensions: true,
    })
    lenisRef.current = lenis
    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    return () => {
      gsap.ticker.remove(raf)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useLayoutEffect(() => {
    const sheet = sheetRef.current
    if (!sheet) return
    const lenis = lenisRef.current
    if (lenis) {
      lenis.resize()
      lenis.scrollTo(0, { immediate: true })
    } else {
      sheet.scrollTop = 0
    }
    tabRefs.current[activeIndex]?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [activeIndex])

  const onTabKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
      if (!delta) return
      event.preventDefault()
      const total = SECTIONS.length
      const target = (activeIndex + delta + total) % total
      navigateTo(SECTIONS[target].id)
      window.requestAnimationFrame(() => tabRefs.current[target]?.focus())
    },
    [activeIndex, navigateTo],
  )

  return (
    <div className="app">
      <div
        ref={tabListRef}
        className="tabs"
        role="tablist"
        aria-label="Sections"
        onKeyDown={onTabKeyDown}
      >
        <div className="rail">
          {SECTIONS.map((item, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={isActive}
              aria-controls="sheet"
              tabIndex={isActive ? 0 : -1}
              className={`tab${isActive ? ' on' : ''}`}
              style={{ '--s': item.stock, color: item.ink } as CSSProperties}
              onClick={() => navigateTo(item.id)}
            >
              {item.label}
            </button>
          )
        })}
        </div>
      </div>

      <div className="stage">
        <main
          ref={sheetRef}
          id="sheet"
          className="sheet"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          style={{ '--s': section.stock, '--c': section.ink } as CSSProperties}
        >
          {content[active]}
        </main>
      </div>
    </div>
  )
}
