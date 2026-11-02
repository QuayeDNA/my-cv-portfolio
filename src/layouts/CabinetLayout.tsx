import { useCallback, useLayoutEffect, useRef } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { Marquee } from '../components/Marquee'
import { useNav } from '../lib/nav'
import { SECTIONS, nextSection, sectionIndex } from '../lib/sections'
import type { SectionContent } from '../lib/sections'

export function CabinetLayout({ content }: { content: SectionContent }) {
  const { active, navigateTo } = useNav()
  const activeIndex = sectionIndex(active)
  const section = SECTIONS[activeIndex]
  const upcoming = nextSection(active)
  const sheetRef = useRef<HTMLElement>(null)
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  useLayoutEffect(() => {
    if (sheetRef.current) sheetRef.current.scrollTop = 0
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
          <Marquee stock={upcoming.stock} ink={upcoming.ink} text={section.marquee} />
        </main>
      </div>
    </div>
  )
}
