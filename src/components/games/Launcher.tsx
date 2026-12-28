import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { GAMES, GAMES_COPY, type GameId } from '@/data/games'
import { prefersReduced } from '@/hooks/motion'
import { Stage } from './Stage'
import { Tile } from './Tile'

export function Launcher() {
  const [activeId, setActiveId] = useState<GameId>(GAMES[0].id)
  const [direction, setDirection] = useState(1)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activeIndex = Math.max(
    0,
    GAMES.findIndex((game) => game.id === activeId),
  )
  const activeItem = GAMES[activeIndex]

  const select = (index: number, moveFocus = false) => {
    const next = GAMES[index]
    if (!next) return

    if (next.id !== activeId) {
      setDirection(index > activeIndex ? 1 : -1)
      setActiveId(next.id)
    }

    const node = tabRefs.current[index]
    if (moveFocus) node?.focus({ preventScroll: true })
    node?.scrollIntoView({
      behavior: prefersReduced() ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight') {
      nextIndex = (activeIndex + 1) % GAMES.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (activeIndex - 1 + GAMES.length) % GAMES.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = GAMES.length - 1
    }

    if (nextIndex === null) return
    event.preventDefault()
    select(nextIndex, true)
  }

  return (
    <div className="mt-10">
      <div className="mb-4 flex items-center gap-3" aria-hidden="true">
        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-bone/75">
          {GAMES_COPY.launcherLabel}
        </span>
        <span className="h-px flex-1 bg-bone/20" />
      </div>

      <Stage
        item={activeItem}
        items={GAMES}
        direction={direction}
        labelledBy={`game-tab-${activeItem.id}`}
      />

      <div
        role="tablist"
        aria-label="Games and projects"
        onKeyDown={handleKeyDown}
        className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-5 pt-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:justify-center lg:overflow-visible lg:px-0"
      >
        {GAMES.map((item, index) => (
          <Tile
            key={item.id}
            item={item}
            active={item.id === activeId}
            tabIndex={item.id === activeId ? 0 : -1}
            onSelect={() => select(index)}
            buttonRef={(node) => {
              tabRefs.current[index] = node
            }}
          />
        ))}
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`${activeItem.title}, ${activeItem.status.toLowerCase()}`}
      </div>
    </div>
  )
}
