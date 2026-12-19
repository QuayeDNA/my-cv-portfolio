export type SlabId = 'game' | 'design' | 'software'
export type SceneMeta = { id: string; title: string; tag: string }

/** The scenes in each card. Titles and tags feed the slab's scene tabs, the title card and the tab icons. */
export const STAGES: Record<SlabId, { seconds: number; scenes: SceneMeta[] }> = {
  game: {
    seconds: 6,
    scenes: [
      { id: 'shooter', title: 'Space shooter', tag: 'pixel art' },
      { id: 'platformer', title: 'Platformer', tag: 'vector' },
      { id: 'racer', title: 'Racer', tag: 'vector' },
    ],
  },
  design: {
    seconds: 6,
    scenes: [
      { id: 'identity', title: 'Brand identity', tag: 'logo & mark' },
      { id: 'social', title: 'Social', tag: 'posts & sizes' },
      { id: 'print', title: 'Print & layout', tag: 'type & grid' },
    ],
  },
  software: {
    seconds: 6,
    scenes: [
      { id: 'web', title: 'Web', tag: 'react & gsap' },
      { id: 'mobile', title: 'Mobile', tag: 'swipe & gesture' },
      { id: 'desktop', title: 'Desktop tool', tag: 'upload to export' },
    ],
  },
}