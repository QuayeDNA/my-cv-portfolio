import { SceneIcon } from './stage/icons'
import type { SceneMeta } from './stage/config'

/** The slab's caption: the scene names double as the scene nav, with a progress bar on the current one. */
export function SceneTabs({ title, scenes, scene, goTo, seconds, live }: { title: string; scenes: SceneMeta[]; scene: number; goTo: (i: number) => void; seconds: number; live: boolean }) {
  return (
    <div className="wi-tabs" role="tablist" aria-label={`${title} demos`}>
      {scenes.map((s, i) => (
        <button
          key={s.id}
          type="button"
          role="tab"
          aria-selected={i === scene}
          className="wi-tab"
          onClick={(e) => {
            e.stopPropagation()
            goTo(i)
          }}
        >
          <SceneIcon id={s.id} />
          <span>
            {s.title}
            <small>{s.tag}</small>
          </span>
          {i === scene && <i key={scene} className="wi-prog" style={{ animationDuration: `${seconds}s`, animationPlayState: live ? 'running' : 'paused' }} />}
        </button>
      ))}
    </div>
  )
}