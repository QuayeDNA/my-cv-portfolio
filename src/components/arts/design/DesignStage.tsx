import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { STAGES } from '../../stage/config'
import { artboardX } from './pan'
import { IdentityScene } from './scenes/IdentityScene'
import { SocialScene } from './scenes/SocialScene'
import { PrintScene } from './scenes/PrintScene'

const SIZES = ['wi-d-art--identity', 'wi-d-art--social', 'wi-d-art--print']

/**
 * The camera viewport for the design card: a horizontal strip of three artboards (one per scene),
 * plus the pan cursor layer. The strip is translated so the active artboard is centred;
 * `canvasPan` in stage/transitions tweens that same transform.
 */
export function DesignStage({ live, scene }: { live: boolean; scene: number }) {
  const stage = useRef<HTMLDivElement>(null)
  const view = useRef<HTMLDivElement>(null)
  const strip = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const v = view.current
    const s = strip.current
    if (!v || !s) return
    const ruler = stage.current?.closest('.wi-d-board')?.querySelector<HTMLElement>('.wi-ruler--x')
    const place = () => {
      // while a canvasPan tween owns the transform, leave it alone
      if (s.dataset.panning === '1' || gsap.isTweening(s)) return
      const x = artboardX(s, v, scene)
      gsap.set(s, { x })
      if (ruler) ruler.style.backgroundPositionX = `${x}px`
    }
    place()
    // the slab grows/shrinks when it opens, closes or crosses a breakpoint; keep the artboard centred
    const ro = new ResizeObserver(place)
    ro.observe(v)
    ro.observe(s)
    return () => ro.disconnect()
  }, [scene])

  const { scenes } = STAGES.design
  return (
    <div ref={stage} className="wi-d-stage">
      <div ref={view} className="wi-d-zoom">
        <div ref={strip} className="wi-d-strip" data-scene={scene}>
          {scenes.map((meta, i) => (
            <div key={meta.id} className={`wi-d-art ${SIZES[i]}${i === scene ? ' is-on' : ''}`}>
              <span className="wi-d-aname">{meta.title}</span>
              <i /><i /><i /><i />
              <div className="wi-d-canvas">
                {i === 0 && <IdentityScene active={live && scene === 0} />}
                {i === 1 && <SocialScene active={live && scene === 1} />}
                {i === 2 && <PrintScene active={live && scene === 2} />}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="wi-d-pancursor" aria-hidden="true">
        <svg viewBox="0 0 16 20" aria-hidden="true" focusable="false">
          <path d="M1 1 L1 16 L5 12 L8 19 L11 17.5 L8 11 L14 11 Z" fill="#2a1620" stroke="#fffaf0" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}
