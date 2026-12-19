import { Doodle, Note, PATHS } from '../doodle'

const G = 'wi-s-sd'
const u = (n: number) => `calc(${n} * var(--u))`
const box = (n: number) => ({ width: u(n), height: u(n) })

/** Hand-drawn margin doodles for the software card, one set per scene. */
export function SoftwareSceneDoodles({ scene }: { scene: number }) {
  if (scene === 0) {
    return (
      <>
        <Note className={G} depth={22} style={{ right: '1%', top: u(-2.4), transform: 'rotate(4deg)' }}>
          ship it!
        </Note>
        <Doodle className={G} d={PATHS.arrowToCode} depth={24} style={{ left: '1%', top: u(28), ...box(7) }} />
        <Doodle className={G} d={PATHS.zap} depth={20} style={{ right: '1%', top: u(42), ...box(6) }} />
        <Doodle className={G} d={PATHS.star} depth={26} tone="ink" wiggle style={{ right: '1.5%', top: u(8), ...box(5) }} />
      </>
    )
  }

  if (scene === 1) {
    return (
      <>
        <Note className={G} depth={22} style={{ left: '1.5%', top: u(-2.2), transform: 'rotate(-5deg)' }}>
          swipe →
        </Note>
        <Doodle className={G} d={PATHS.hopArrow} depth={24} style={{ right: '1%', top: u(11), ...box(7) }} />
        <Doodle className={G} d={PATHS.heart} depth={20} tone="ink" style={{ left: '1%', top: u(45), ...box(6) }} />
        <Doodle className={G} d={PATHS.dashes} depth={26} style={{ right: '1.5%', top: u(49), width: u(7), height: u(3) }} />
      </>
    )
  }

  return (
    <>
      <Note className={G} depth={22} style={{ left: '1.5%', top: u(-2.4), transform: 'rotate(-3deg)' }}>
        drop it here
      </Note>
      <Doodle className={G} d={PATHS.bulb} depth={24} style={{ right: '1%', top: u(7), width: u(6), height: u(7) }} />
      <Doodle className={G} d={PATHS.dashes} depth={20} style={{ left: '1%', top: u(14), width: u(7), height: u(3) }} />
      <Doodle className={G} d={PATHS.spark} depth={26} tone="ink" wiggle style={{ right: '1.5%', top: u(47), ...box(5) }} />
    </>
  )
}
