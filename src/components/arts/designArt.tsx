import { DesignStage } from './design/DesignStage'

/**
 * Graphic design card frame: a design-tool pasteboard (rulers, a camera viewport) holding a strip
 * of three artboards. The scenes live in ./design; the camera pan is the card's transition.
 */
export function DesignArt({ live, scene }: { live: boolean; scene: number }) {
  return (
    <div className="wi-art wi-art--design">
      <div className="wi-d-board" data-d="6" aria-hidden="true">
        <i className="wi-ruler wi-ruler--x" />
        <i className="wi-ruler wi-ruler--y" />
        <div className="wi-view">
          <DesignStage live={live} scene={scene} />
        </div>
      </div>
    </div>
  )
}
