import gsap from 'gsap'
import { Doodle, Note, PATHS } from './doodle'
import { useIdle, type Units } from '../../hooks/useIdle'

// Code lines "type" in with stepped clip-path, caret blinks, tiles float.
function build(U: Units) {
  const type = gsap.timeline({ repeat: -1, repeatDelay: 1.6 })
  type
    .fromTo('[data-line]', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, stagger: 0.7, ease: 'steps(18)' })
    .to({}, { duration: 0.1 })
  const caret = gsap.to('.wi-s-caret', { opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: 'steps(1)' })
  const tiles = gsap.to('.wi-s-tile', { y: U(-1.6), duration: 2.2, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.7 })
  return [type, caret, tiles]
}

export function SoftwareArt({ live }: { live: boolean }) {
  const ref = useIdle(build, live)
  return (
    <div ref={ref} className="wi-art" aria-hidden="true">
      <div className="wi-s-tile" data-d="18" style={{ left: '2%', top: '6cqh' }}>{'<Card />'}</div>
      <div className="wi-s-tile" data-d="22" style={{ right: '2%', top: '30cqh' }}>Webflow</div>
      <div className="wi-s-win" data-d="8" style={{ left: '50%', marginLeft: '-26cqh', top: '9cqh', width: '52cqh' }}>
        <div className="wi-s-dots"><b /><b /><b /></div>
        <div className="wi-s-l" data-line="">
          <s>const</s> tl = gsap.<em>timeline</em>()
        </div>
        <div className="wi-s-l" data-line="">
          tl.<em>from</em>(<u>{'".hero"'}</u>, {'{ y: '}<s>60</s>{' })'}
        </div>
        <div className="wi-s-l" data-line="">
          {'  .'}<em>to</em>(<u>{'".card"'}</u>, {'{ stagger: '}<s>.1</s>{' })'}
        </div>
        <div className="wi-s-l" data-line="">
          ship(<u>{'"it"'}</u>)<span className="wi-s-caret" />
        </div>
      </div>

      {/* doodles */}
      <Doodle tone="ink" wiggle depth={24} vb="0 0 40 48" d={PATHS.bulb} style={{ left: '23%', top: '-3cqh', width: '7cqh', height: '8cqh' }} />
      <Doodle stretch depth={14} vb="0 0 52 24" d={PATHS.squiggle} style={{ left: '50%', marginLeft: '-20cqh', top: '46cqh', width: '40cqh', height: '7cqh' }} />
      <Note depth={26} style={{ left: '80%', top: '6cqh', transform: 'rotate(-6deg)' }}>ship it!</Note>
      <Doodle tone="ink" depth={22} d={PATHS.arrowToCode} style={{ left: '76%', top: '14cqh', width: '8cqh', height: '8cqh' }} />
      <Doodle wiggle depth={18} d={PATHS.spark} style={{ left: '86%', top: '47cqh', width: '6cqh', height: '6cqh' }} />
    </div>
  )
}