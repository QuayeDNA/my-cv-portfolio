import { GameScreen } from './game/GameScreen'

/** Game development card: a small arcade screen cycling three demos (see ./game). Doodles are per scene. */
export function GameArt({ live }: { live: boolean }) {
  return (
    <div className="wi-art wi-art--game">
      <GameScreen live={live} />
    </div>
  )
}