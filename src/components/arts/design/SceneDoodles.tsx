import { Doodle, Note, PATHS } from '../doodle'

const G = 'wi-d-sd'
const u = (n: number) => `calc(${n} * var(--u))`
const box = (n: number) => ({ width: u(n), height: u(n) })
/** Doodles hug the active artboard: its centre is the camera centre, so offset from 50%. */
const at = (n: number) => `calc(50% + ${n} * var(--u))`

/** Hand-drawn margin doodles for the design card, one set per scene. */
export function DesignSceneDoodles({ scene }: { scene: number }) {
  if (scene === 0) {
    return (
      <>
        <Note className={G} depth={22} style={{ left: at(-33), top: u(-2.4), transform: 'rotate(-5deg)' }}>
          logo time!
        </Note>
        <Doodle className={G} d={PATHS.star} depth={24} tone="ink" wiggle style={{ left: at(-34), top: u(9), ...box(6) }} />
        <Doodle className={G} d={PATHS.squiggle} vb="0 0 52 24" depth={20} style={{ left: at(26), top: u(5.5), width: u(7.5), height: u(3.4) }} />
        <Doodle className={G} d={PATHS.aster} depth={26} wiggle style={{ left: at(29), top: u(45), ...box(5) }} />
      </>
    )
  }

  if (scene === 1) {
    return (
      <>
        <Note className={G} depth={22} style={{ left: at(-25), top: u(-2.2), transform: 'rotate(-4deg)' }}>
          post it.
        </Note>
        <Doodle className={G} d={PATHS.heart} depth={24} style={{ left: at(21), top: u(8), ...box(7) }} />
        <Doodle className={G} d={PATHS.spark} depth={20} tone="ink" wiggle style={{ left: at(-26), top: u(44), ...box(6) }} />
        <Doodle className={G} d={PATHS.dashes} depth={26} style={{ left: at(20), top: u(48), width: u(7), height: u(3) }} />
      </>
    )
  }

  return (
    <>
      <Note className={G} depth={22} style={{ left: at(19.5), top: u(-2.4), transform: 'rotate(3deg)' }}>
        mind the bleed
      </Note>
      <Doodle className={G} d={PATHS.arrowToType} depth={24} style={{ left: at(-22), top: u(12), ...box(7) }} />
      <Doodle className={G} d={PATHS.underline} vb="0 0 200 14" depth={20} style={{ left: at(-14.5), top: u(44), width: u(9), height: u(1.4) }} />
      <Doodle className={G} d={PATHS.aster} depth={26} tone="ink" wiggle style={{ left: at(19.5), top: u(22), ...box(5) }} />
    </>
  )
}
