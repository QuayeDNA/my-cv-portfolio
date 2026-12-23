import { useRef } from 'react'
import { STAGES } from '../stage/config'
import { DesktopScene } from './software/scenes/DesktopScene'
import { MobileScene } from './software/scenes/MobileScene'
import { WebScene } from './software/scenes/WebScene'
import { SoftwareSceneDoodles } from './software/SceneDoodles'
import { useSceneDoodles } from './useSceneDoodles'

/**
 * Software card frame: an app window whose tab strip mirrors the scenes (web, mobile, desktop tool).
 * All three scenes stay mounted; only the current one carries `is-on`. Flash, scanline and cursor
 * are the pieces `tabSwitch` animates on top of the view.
 */
export function SoftwareArt({ live, scene }: { live: boolean; scene: number }) {
  const { scenes } = STAGES.software
  const ref = useRef<HTMLDivElement>(null)
  useSceneDoodles(ref, scene, live, 'wi-s-sd')

  return (
    <div ref={ref} className="wi-art wi-art--software" data-scene={scene}>
      <div className="wi-s-win" data-d="6" aria-hidden="true">
        <div className="wi-s-bar">
          <span className="wi-s-dots"><b /><b /><b /></span>
          {scenes.map((s, i) => (
            <span key={s.id} className={`wi-s-tab${i === scene ? ' is-cur' : ''}`}>{s.title}</span>
          ))}
        </div>
        <div className="wi-view">
          <WebScene active={live && scene === 0} />
          <MobileScene active={live && scene === 1} />
          <DesktopScene active={live && scene === 2} />
        </div>
        <i className="wi-s-flash" />
        <i className="wi-s-scanline" />
        <i className="wi-s-cursor" />
      </div>
      <div className="wi-s-doodles" aria-hidden="true">
        <SoftwareSceneDoodles scene={scene} />
      </div>
    </div>
  )
}
