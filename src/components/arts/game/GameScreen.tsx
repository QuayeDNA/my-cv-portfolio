import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { prefersReduced } from '@/hooks/motion'
import { SceneDoodles } from './SceneDoodles'
import { PlatformerScene } from './scenes/PlatformerScene'
import { RacerScene } from './scenes/RacerScene'
import { ShooterScene } from './scenes/ShooterScene'

const SCENE_SECONDS = 6
const GRID: [number, number] = [16, 9]
const STAGGER: gsap.StaggerVars = { amount: 0.35, grid: GRID, from: 'start', axis: 'x' }

const SCENES = [
  { id: 'shooter', title: 'Space shooter', tag: 'pixel art' },
  { id: 'platformer', title: 'Platformer', tag: 'vector' },
  { id: 'racer', title: 'Racer', tag: 'vector' },
] as const

/** Tiny pixel icons for the nav (currentColor, so they follow the slab). */
function Icon({ id }: { id: (typeof SCENES)[number]['id'] }) {
  if (id === 'shooter')
    return (
      <svg viewBox="0 0 12 7" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="currentColor" d="M1 3h8v1H1zM3 2h5v3H3zM4 0h2v2H4zm0 5h2v2H4zM9 3h3v1H9z" />
      </svg>
    )
  if (id === 'platformer')
    return (
      <svg viewBox="0 0 12 7" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="currentColor" d="M3 0h6v5H3z" />
        <path fill="var(--bg)" d="M4 1h1v2H4zm3 0h1v2H7z" />
        <path fill="currentColor" d="M0 6h12v1H0z" />
      </svg>
    )
  return (
    <svg viewBox="0 0 12 7" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="currentColor" d="M3 0h6l1 3h2v3H0V3h2zM1 5h2v2H1zm8 0h2v2H9z" />
    </svg>
  )
}

/**
 * The arcade screen: three attract-mode demos, one 6s beat each, joined by a pixel-block wipe.
 * `live` = the slab is open and revealed. Autoplay runs only then; clicking a nav icon jumps to a scene.
 */
export function GameScreen({ live }: { live: boolean }) {
  const [scene, setScene] = useState(0)
  const screen = useRef<HTMLDivElement>(null)
  const wipe = useRef<gsap.core.Timeline | null>(null)
  const reduce = prefersReduced()

  const goTo = useCallback(
    (to: number) => {
      const el = screen.current
      if (to === scene || wipe.current?.isActive()) return
      if (reduce || !el) {
        setScene(to)
        return
      }
      const cells = el.querySelectorAll('.wi-g-wipe i')
      wipe.current = gsap
        .timeline()
        .to(cells, { scale: 1.06, duration: 0.18, ease: 'power2.in', stagger: STAGGER })
        .add(() => setScene(to))
        .to(cells, { scale: 0, duration: 0.18, ease: 'power2.out', stagger: STAGGER })
    },
    [scene, reduce],
  )

  // autoplay: advance every SCENE_SECONDS while the slab is open
  useEffect(() => {
    if (!live || reduce) return
    const call = gsap.delayedCall(SCENE_SECONDS, () => goTo((scene + 1) % SCENES.length))
    return () => {
      call.kill()
    }
  }, [live, scene, goTo, reduce])

  // CRT flash when the slab opens
  useEffect(() => {
    const el = screen.current?.querySelector('.wi-g-flash')
    if (!live || reduce || !el) return
    gsap.fromTo(el, { opacity: 0.9 }, { opacity: 0, duration: 0.45, ease: 'power2.out' })
  }, [live, reduce])

  // title card ("GAME 1/3") on every scene start
  useEffect(() => {
    const card = screen.current?.querySelector('.wi-g-card')
    if (!card) return
    if (!live) {
      gsap.set(card, { opacity: 0 })
      return
    }
    if (reduce) {
      gsap.set(card, { opacity: 1, y: 0 })
      return
    }
    const tl = gsap
      .timeline({ delay: 0.25 })
      .fromTo(card, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' })
      .to(card, { opacity: 0, duration: 0.4 }, '+=1.5')
    return () => {
      tl.kill()
    }
  }, [scene, live, reduce])

  // redraw this scene's doodles each time the scene changes (the slab itself handles the first draw on open)
  useEffect(() => {
    const art = screen.current?.parentElement
    if (!art || !live || reduce) return
    const paths = art.querySelectorAll('.wi-g-sd path')
    const notes = art.querySelectorAll('.wi-g-sd.wi-dd-note')
    const tl = gsap
      .timeline({ delay: 0.55 })
      .fromTo(paths, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out' })
      .fromTo(notes, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.12, ease: 'power3.out' }, 0.15)
    return () => {
      tl.kill()
    }
  }, [scene, live, reduce])

  // stop a half-finished wipe if the component goes away
  useEffect(() => () => void wipe.current?.kill(), [])

  const cur = SCENES[scene]
  return (
    <>
      <div ref={screen} className="wi-g-screen" data-d="6" aria-hidden="true">
        <div className="wi-g-view">
          <div className={`wi-g-scene${scene === 0 ? ' is-on' : ''}`}>
            <ShooterScene active={live && scene === 0} />
          </div>
          <div className={`wi-g-scene${scene === 1 ? ' is-on' : ''}`}>
            <PlatformerScene active={live && scene === 1} />
          </div>
          <div className={`wi-g-scene${scene === 2 ? ' is-on' : ''}`}>
            <RacerScene active={live && scene === 2} />
          </div>
          <div className="wi-g-scan" />
          <div className="wi-g-flash" />
          <div className="wi-g-wipe">
            {Array.from({ length: GRID[0] * GRID[1] }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="wi-g-card">
            <small>GAME {scene + 1}/{SCENES.length}</small>
            <b>{cur.title}</b>
            <small>{cur.tag}</small>
          </div>
        </div>
      </div>

      <SceneDoodles key={scene} scene={scene} />

      <div className="wi-g-nav" role="group" aria-label="Game demos">
        {SCENES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="wi-g-dot"
            aria-label={`${s.title} (${s.tag})`}
            aria-pressed={i === scene}
            tabIndex={live ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation()
              goTo(i)
            }}
          >
            <Icon id={s.id} />
          </button>
        ))}
      </div>
    </>
  )
}