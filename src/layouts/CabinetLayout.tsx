import { useCallback, useEffect, useRef } from 'react'
import type { CSSProperties, KeyboardEvent, TouchEvent as ReactTouchEvent } from 'react'
import { Marquee } from '../components/Marquee'
import { useNav } from '../lib/nav'
import { MARQUEE_LINES, SECTIONS, TITLES, sectionIndex } from '../lib/sections'
import type { SectionContent } from '../lib/sections'

const PANEL_ID = 'portfolio-panel'

function pad(value: number) {
  return String(value + 1).padStart(2, '0')
}

function FolderFooter({
  index,
  onNavigate,
}: {
  index: number
  onNavigate: (index: number) => void
}) {
  const section = SECTIONS[index]
  const previous = SECTIONS[index - 1]
  const next = SECTIONS[index + 1]
  return (
    <footer className="folder-footer no-print mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-current/30 py-5 text-sm">
      <p className="font-semibold">
        Folder {pad(index)} / {pad(SECTIONS.length - 1)} — {section.label}
      </p>
      <nav className="flex items-center gap-5">
        <button
          type="button"
          onClick={() => onNavigate(index - 1)}
          className="font-semibold underline decoration-current/30 underline-offset-4 hover:decoration-current disabled:opacity-40"
          disabled={!previous}
        >
          ← {previous ? previous.label : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate(index + 1)}
          className="font-semibold underline decoration-current/30 underline-offset-4 hover:decoration-current disabled:opacity-40"
          disabled={!next}
        >
          {next ? next.label : 'End'} →
        </button>
      </nav>
    </footer>
  )
}

export function CabinetLayout({ content }: { content?: SectionContent }) {
  const { active, navigateTo } = useNav()
  const activeIndex = sectionIndex(active)
  const section = SECTIONS[activeIndex]
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const tabListRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const goTo = useCallback(
    (index: number, focusPanel = false) => {
      const total = SECTIONS.length
      const wrapped = ((index % total) + total) % total
      navigateTo(SECTIONS[wrapped].id)
      if (focusPanel) {
        requestAnimationFrame(() => panelRef.current?.focus())
      } else {
        tabRefs.current[wrapped]?.focus()
      }
    },
    [navigateTo],
  )

  useEffect(() => {
    document.title = TITLES[active]
  }, [active])

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable ||
        target?.closest('[role="tablist"]')
      ) {
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goTo(activeIndex + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goTo(activeIndex - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, goTo])

  useEffect(() => {
    const rail = tabListRef.current
    const tab = tabRefs.current[activeIndex]
    if (!rail || !tab) return
    if (rail.scrollWidth <= rail.clientWidth) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    tab.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [activeIndex])

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(index + 1, true)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(index - 1, true)
    } else if (event.key === 'Home') {
      event.preventDefault()
      goTo(0, true)
    } else if (event.key === 'End') {
      event.preventDefault()
      goTo(SECTIONS.length - 1, true)
    }
  }

  const onTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const onTouchEnd = (event: ReactTouchEvent<HTMLElement>) => {
    const start = touchStart.current
    if (!start) return
    touchStart.current = null
    const touch = event.changedTouches[0]
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return
    goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1, true)
  }

  const pageStyle = {
    backgroundColor: section.stock,
    color: section.ink,
    '--page-stock': section.stock,
  } as CSSProperties

  const nextSection = SECTIONS[(activeIndex + 1) % SECTIONS.length]
  const marqueeDirection = activeIndex % 2 === 0 ? 'left' : 'right'

  return (
    <div className="app-shell flex h-dvh flex-col overflow-hidden bg-bone p-(--frame-mobile) text-ink sm:p-(--frame)">
      <div className="tab-strip no-print w-full shrink-0">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 sm:hidden"
          style={{ backgroundImage: 'linear-gradient(to right, var(--color-bone), transparent)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 sm:hidden"
          style={{ backgroundImage: 'linear-gradient(to left, var(--color-bone), transparent)' }}
          aria-hidden="true"
        />
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Portfolio sections"
          className="scrollbar-none flex w-full snap-x snap-mandatory items-end gap-(--tab-gap) overflow-x-auto overscroll-x-contain px-(--row-inset) scroll-px-(--row-inset) sm:snap-none sm:overflow-visible"
        >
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
                aria-controls={PANEL_ID}
                tabIndex={isActive ? 0 : -1}
                onClick={() => goTo(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`paper relative flex min-w-24 flex-none snap-start items-center justify-center rounded-t-(--tab-r) px-4 pb-(--tab-overlap) font-sans text-[0.9375rem] transition-[transform,background-color,color] duration-(--t-hover) ease-paper sm:min-w-0 sm:flex-1 ${
                  isActive
                    ? 'z-10 h-(--tab-h-active) border-0 font-bold'
                    : 'z-0 h-(--tab-h) border border-b-0 border-current/25 font-semibold hover:-translate-y-1 focus-visible:-translate-y-1'
                }`}
                style={
                  {
                    backgroundColor: item.stock,
                    color: item.ink,
                    '--tab-stock': item.stock,
                  } as CSSProperties
                }
              >
                {isActive && (
                  <>
                    <span className="tab-fillet tab-fillet-left paper" aria-hidden="true" />
                    <span className="tab-fillet tab-fillet-right paper" aria-hidden="true" />
                  </>
                )}
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="page-stage relative -mt-(--tab-overlap) min-h-0 flex-1">
        <section
          ref={panelRef}
          id={PANEL_ID}
          role="tabpanel"
          aria-labelledby={`tab-${section.id}`}
          tabIndex={0}
          style={pageStyle}
          className="sheet paper relative z-10 h-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-(--body-r)"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            key={section.id}
            className="sheet-in mx-auto flex min-h-full w-full max-w-(--sheet-max) flex-col"
          >
            <div className="sheet-body flex min-h-full flex-1 flex-col">
              {content?.[section.id]}
              <div className="mt-auto py-12">
                <Marquee
                  stock={nextSection.stock}
                  ink={nextSection.ink}
                  text={MARQUEE_LINES[section.id]}
                  direction={marqueeDirection}
                />
              </div>
              <FolderFooter index={activeIndex} onNavigate={handleFooterNavigate} />
            </div>
          </div>
        </section>
      </div>
    </div>
  )

  function handleFooterNavigate(index: number) {
    if (index < 0 || index >= SECTIONS.length) return
    goTo(index, true)
  }
}
