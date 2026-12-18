import { Doodle, Note, PATHS } from '../doodle'

const u = (n: number) => `calc(${n} * var(--u))`
const box = (n: number) => ({ width: u(n), height: u(n) })
const G = 'wi-g-sd' // marks per-scene doodles so GameScreen can redraw them on every scene change

/**
 * Margin doodles around the arcade screen, one set per game. They render as direct children of `.wi-art`
 * (it is the positioned parent), sit over the bezel like stickers, and redraw whenever the scene changes.
 */
export function SceneDoodles({ scene }: { scene: number }) {
  if (scene === 0)
    return (
      <>
        <Note className={G} depth={26} style={{ left: '4%', top: u(-4.5), transform: 'rotate(-6deg)' }}>pew pew!</Note>
        <Doodle className={G} wiggle depth={24} d={PATHS.zap} style={{ left: '-0.5%', top: u(28), ...box(8) }} />
        <Doodle className={G} depth={18} d={PATHS.rays} style={{ right: '0.5%', top: u(-3), ...box(8) }} />
        <Doodle className={G} wiggle tone="ink" depth={22} d={PATHS.star} style={{ right: '1.5%', top: u(43), ...box(6) }} />
      </>
    )
  if (scene === 1)
    return (
      <>
        <Note className={G} depth={26} style={{ left: '6%', top: u(-4.5), transform: 'rotate(-8deg)' }}>jump!</Note>
        <Doodle className={G} depth={22} d={PATHS.hopArrow} style={{ right: '-0.5%', top: u(8), ...box(9) }} />
        <Doodle className={G} wiggle depth={20} d={PATHS.heart} style={{ left: '0%', top: u(38), ...box(7) }} />
        <Doodle className={G} wiggle tone="ink" depth={24} d={PATHS.spark} style={{ right: '2%', top: u(44), ...box(6) }} />
      </>
    )
  return (
    <>
      <Note className={G} depth={26} style={{ right: '6%', top: u(-4.5), transform: 'rotate(5deg)' }}>faster!</Note>
      <Doodle className={G} depth={20} d={PATHS.dashes} style={{ left: '-1%', top: u(22), ...box(9) }} />
      <Doodle className={G} wiggle depth={22} d={PATHS.flame} style={{ right: '0%', top: u(32), ...box(8) }} />
      <Doodle className={G} wiggle tone="ink" depth={24} d={PATHS.spark} style={{ left: '1%', top: u(-3), ...box(6) }} />
    </>
  )
}