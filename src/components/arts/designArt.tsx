import gsap from 'gsap'
import { Doodle, Note, PATHS } from './doodle'
import { useIdle, type Units } from '../../hooks/useIdle'

// Circle drifts, ring turns, the glyph breathes, swatches bob.
function build(U: Units) {
  const shapes = gsap.timeline({ repeat: -1, yoyo: true })
  shapes
    .to('.wi-d-circle', { x: U(6), y: U(4), duration: 3, ease: 'sine.inOut' }, 0)
    .to('.wi-d-ring', { rotation: 90, scale: 1.12, duration: 3, ease: 'sine.inOut' }, 0)
    .to('.wi-d-aa', { rotation: -5, duration: 3, ease: 'sine.inOut' }, 0)
  const swatches = gsap.to('[data-sw]', { y: U(-1.4), duration: 0.8, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.12 })
  return [shapes, swatches]
}

const SWATCHES = ['#2a3ca8', '#f2c94c', '#1f5d3a', '#a82a2a', '#f4f1ea']

export function DesignArt({ live }: { live: boolean }) {
  const ref = useIdle(build, live)
  return (
    <div ref={ref} className="wi-art" aria-hidden="true">
      <div className="wi-d-circle" data-d="8" style={{ left: '20%', top: '6cqh', width: '34cqh', height: '34cqh' }} />
      <div className="wi-d-ring" data-d="16" style={{ right: '14%', top: '2cqh', width: '30cqh', height: '30cqh' }} />
      <div className="wi-d-aa" data-d="12" style={{ left: '50%', marginLeft: '-14cqh', top: '12cqh' }}>Aa</div>
      <div className="wi-d-bar" data-d="20" style={{ left: '8%', top: '40cqh', width: '30cqh', height: '2.4cqh' }} />
      <div className="wi-d-bar" data-d="20" style={{ left: '8%', top: '45cqh', width: '20cqh', height: '2.4cqh' }} />
      <div className="wi-d-reg" data-d="5" style={{ right: '6%', bottom: '6cqh' }} />
      <div className="wi-d-reg" data-d="5" style={{ left: '4%', top: '4cqh' }} />
      <div style={{ left: '50%', marginLeft: '-19cqh', bottom: 0, display: 'flex', gap: '2cqh' }}>
        {SWATCHES.map((c) => (
          <div key={c} className="wi-d-sw" data-sw="" style={{ background: c }} />
        ))}
      </div>

      {/* doodles */}
      <Doodle tone="ink" stretch depth={10} vb="0 0 120 80" d={PATHS.scribble} style={{ left: '50%', marginLeft: '-24cqh', top: '8cqh', width: '48cqh', height: '32cqh' }} />
      <Doodle depth={18} vb="0 0 52 24" d={PATHS.squiggle} style={{ left: '8%', top: '51cqh', width: '22cqh', height: '10cqh' }} />
      <Doodle tone="ink" wiggle depth={24} vb="0 0 30 30" d={PATHS.aster} style={{ left: '56%', top: '3cqh', width: '6cqh', height: '6cqh' }} />
      <Note depth={26} style={{ right: '6%', top: '35cqh', transform: 'rotate(6deg)' }}>kern me</Note>
      <Doodle tone="ink" depth={22} d={PATHS.arrowToType} style={{ right: '25%', top: '27.5cqh', width: '8cqh', height: '8cqh' }} />
      <Doodle wiggle depth={20} d={PATHS.star} style={{ left: '80%', bottom: '1cqh', width: '6cqh', height: '6cqh' }} />
    </div>
  )
}