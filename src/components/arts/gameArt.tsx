import { Doodle, PATHS } from './doodle'
import { GameScreen } from './game/GameScreen'

/**
 * Game development card: a small arcade screen cycling three demos (see ./game).
 * Doodles here are generic for now; per-scene doodles come once the other scenes exist.
 */
export function GameArt({ live }: { live: boolean }) {
  return (
    <div className="wi-art wi-art--game">
      <GameScreen live={live} />
      <Doodle wiggle depth={26} d={PATHS.spark} style={{ left: '1%', top: 'calc(-3 * var(--u))', width: 'calc(7 * var(--u))', height: 'calc(7 * var(--u))' }} />
      <Doodle wiggle depth={22} d={PATHS.star} style={{ right: '1%', top: 'calc(40 * var(--u))', width: 'calc(6 * var(--u))', height: 'calc(6 * var(--u))' }} />
      <Doodle tone="ink" depth={16} d={PATHS.spiral} style={{ right: '8%', top: 'calc(-4 * var(--u))', width: 'calc(7 * var(--u))', height: 'calc(7 * var(--u))' }} />
    </div>
  )
}
