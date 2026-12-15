import gsap from 'gsap'
import { Doodle, Note, PATHS } from './doodle'
import { useIdle, type Units } from '../../hooks/useIdle'

// Hop with squash and stretch, clouds drift, coins bob. Selectors are scoped to this scene.
function build(U: Units) {
  const hop = gsap.timeline({ repeat: -1, repeatDelay: 0.35 })
  hop
    .to('.wi-g-hero', { scaleY: 0.78, scaleX: 1.18, duration: 0.16, ease: 'power1.in' })
    .to('.wi-g-hero', { y: U(-9), scaleY: 1.15, scaleX: 0.9, duration: 0.34, ease: 'power2.out' })
    .to('.wi-g-shadow', { scale: 0.6, opacity: 0.5, duration: 0.34, ease: 'power2.out' }, '<')
    .fromTo('.wi-g-lines', { autoAlpha: 0, y: U(3) }, { autoAlpha: 1, y: U(-1), duration: 0.25, ease: 'power2.out' }, '<')
    .to('.wi-g-hero', { y: 0, scaleY: 1, scaleX: 1, duration: 0.34, ease: 'power2.in' })
    .to('.wi-g-shadow', { scale: 1, opacity: 1, duration: 0.34, ease: 'power2.in' }, '<')
    .to('.wi-g-lines', { autoAlpha: 0, duration: 0.2 }, '<')
    .to('.wi-g-hero', { scaleY: 0.7, scaleX: 1.25, duration: 0.09 })
    .to('.wi-g-hero', { scaleY: 1, scaleX: 1, duration: 0.3, ease: 'elastic.out(1,.4)' })
  const drift = gsap.to('[data-drift]', { x: U(4), duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.6 })
  const coins = gsap.to('[data-coin]', { y: U(-1.6), duration: 0.7, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.2 })
  return [hop, drift, coins]
}

export function GameArt({ live }: { live: boolean }) {
  const ref = useIdle(build, live)
  return (
    <div ref={ref} className="wi-art" aria-hidden="true">
      <div className="wi-g-hill" data-d="6" style={{ left: '2%', bottom: '6cqh', width: '34cqh', height: '34cqh' }} />
      <div className="wi-g-hill" data-d="6" style={{ right: '4%', bottom: '6cqh', width: '44cqh', height: '44cqh' }} />
      <div className="wi-g-cloud" data-d="14" data-drift="" style={{ left: '8%', top: '8cqh', width: '20cqh' }} />
      <div className="wi-g-cloud" data-d="14" data-drift="" style={{ right: '10%', top: '14cqh', width: '26cqh' }} />
      <div className="wi-g-hud" data-d="4">LV 03 &nbsp; ★★☆</div>
      <div className="wi-g-ground" data-d="3" />
      <div className="wi-g-plat" data-d="18" style={{ left: '64%', bottom: '26cqh' }} />
      <div className="wi-g-coin" data-d="18" data-coin="" style={{ left: '70%', bottom: '31cqh' }} />
      <div className="wi-g-coin" data-d="18" data-coin="" style={{ left: '76%', bottom: '31cqh' }} />
      <div className="wi-g-shadow" data-d="10" style={{ left: '50%', marginLeft: '-4.5cqh', bottom: '9.6cqh' }} />
      <div className="wi-g-hero" data-d="10" style={{ left: '50%', marginLeft: '-5cqh', bottom: '11cqh' }}>
        <i />
        <i />
      </div>

      {/* doodles */}
      <Doodle wiggle depth={26} d={PATHS.spark} style={{ left: '33%', bottom: '34cqh', width: '7cqh', height: '7cqh' }} />
      <Doodle wiggle depth={22} d={PATHS.star} style={{ left: '58%', bottom: '39cqh', width: '6cqh', height: '6cqh' }} />
      <Doodle tone="ink" depth={16} d={PATHS.spiral} style={{ left: '40%', top: '3cqh', width: '7cqh', height: '7cqh' }} />
      <Doodle
        className="wi-g-lines"
        vb="0 0 30 20"
        d={PATHS.speed}
        style={{ left: '50%', marginLeft: '-3.5cqh', bottom: '23cqh', width: '7cqh', height: '5cqh', opacity: 0, visibility: 'hidden' }}
      />
      <Note depth={24} style={{ left: '21%', bottom: '33cqh', transform: 'rotate(-8deg)' }}>jump!</Note>
      <Doodle depth={24} d={PATHS.arrowToHero} style={{ left: '33.5%', bottom: '21.5cqh', width: '9cqh', height: '9cqh' }} />
    </div>
  )
}