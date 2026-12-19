import { useRef } from 'react'
import { DesignStage } from './design/DesignStage'
import { DesignSceneDoodles } from './design/SceneDoodles'
import { useSceneDoodles } from './useSceneDoodles'

/**
 * Graphic design card frame: a design-tool pasteboard (rulers, a camera viewport) holding a strip
 * of three artboards. The scenes live in ./design; the camera pan is the card's transition.
 */
export function DesignArt({ live, scene }: { live: boolean; scene: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useSceneDoodles(ref, scene, live, 'wi-d-sd')

  return (
    <div ref={ref} className="wi-art wi-art--design">
      <div className="wi-d-board" data-d="6" aria-hidden="true">
        <i className="wi-ruler wi-ruler--x" />
        <i className="wi-ruler wi-ruler--y" />
        <div className="wi-view">
          <DesignStage live={live} scene={scene} />
        </div>
      </div>
      <div className="wi-d-doodles" aria-hidden="true">
        <DesignSceneDoodles scene={scene} />
      </div>
    </div>
  )
}
