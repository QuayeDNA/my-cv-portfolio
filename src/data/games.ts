// TODO(owner): replace with per-game design bible URLs if they exist. Until then all three use the index.
const BIBLE_INDEX_URL = 'https://dna-playground.vercel.app/games'
const GAME_IRREGULAR_URL = 'https://dna-playground.vercel.app/games/irregular'
const GAME_ABODE_URL = 'https://dna-playground.vercel.app/games/abode'
const GAME_GOLD_AND_IRON_URL = 'https://dna-playground.vercel.app/games/gold-and-iron'
const GAME_UI_URL = "https://dna-playground.vercel.app/games/ui"
const GAMEHUB_URL = "https://gamehub-mobile.vercel.app/"

export type GameId = 'irregulars' | 'abode' | 'gold-and-iron' | 'hub' | 'ui-showcase'

export type GameKind = 'game' | 'hub' | 'ui'

export type GameStatus = 'In ideation' | 'Project'

export type GameItem = {
  id: GameId
  kind: GameKind
  title: string
  status: GameStatus
  pitch: string
  facts: string[]
  href?: string
  cta?: string
  accent: string
}

export const GAMES: GameItem[] = [
  {
    id: 'irregulars',
    kind: 'game',
    title: 'IRREGULAR',
    status: 'In ideation',
    pitch:
      'A top-down 2D game built around a geometric world, family, identity and high-detail pixel art.',
    facts: [
      'Status: in ideation',
      'Art: high-detail pixel art',
      'On paper: story, world and rules in the design bible',
    ],
    href: GAME_IRREGULAR_URL,
    cta: 'Read the design bible',
    accent: '#7fe3d4',
  },
  {
    id: 'abode',
    kind: 'game',
    title: 'The Long Road Home',
    status: 'In ideation',
    // TODO(owner): replace with one true sentence when it exists.
    pitch: 'A retired colonel, a collapsed country, and two children somewhere in the wreckage. Survival was never the mission — family was.',
    // TODO(owner): add one more true fact, or keep two facts.
    facts: ['Status: in ideation', 'On paper: design bible'],
    href: GAME_ABODE_URL,
    cta: 'Read the design bible',
    accent: '#f2c94c',
  },
  {
    id: 'gold-and-iron',
    kind: 'game',
    title: 'Gold & Iron',
    status: 'In ideation',
    // TODO(owner): replace with one true sentence when it exists.
    pitch: 'A warrior betrayed before the fight began. Taken from his family, he breaks free to burn a path back to everyone he loves.',
    // TODO(owner): add one more true fact, or keep two facts.
    facts: ['Status: in ideation', 'On paper: design bible'],
    href: GAME_GOLD_AND_IRON_URL,
    cta: 'Read the design bible',
    accent: '#e4b13a',
  },
  {
    id: 'hub',
    kind: 'hub',
    title: 'Mobile Game Hub',
    status: 'Project',
    pitch: 'A mobile hub that gives players free access to games from external providers.',
    facts: ['Games come from external providers', 'Free for players', 'Mobile first'],
    // TODO(owner): add the hub URL here when it is live. The button only renders when href is set.
    href: GAMEHUB_URL,
    cta: 'Open the hub',
    accent: '#f2c94c',
  },
  {
    id: 'ui-showcase',
    kind: 'ui',
    title: 'Game UI Showcase',
    status: 'Project',
    pitch: 'Interface components for games, kept next to the design bibles.',
    // TODO(owner): confirm which UI parts exist before keeping this list.
    facts: ['Buttons, bars, slots, dialogue', 'Lives with the bibles'],
    href: GAME_UI_URL,
    cta: 'Open the playground',
    accent: '#f1ede2',
  },
]

export const GAMES_COPY = {
  introNote: 'three on paper, one that connects, one for the interface',
  heading: 'Games, and where each one really stands.',
  launcherLabel: 'In ideation · 3 of 5',
  tileStamp: 'Design bible',
  hub: {
    title: 'Mobile Game Hub',
    body: "The hub doesn't make these games. It connects players to games from external providers, and it's free for players.",
    smallPrint: 'The games belong to their providers. The hub only connects players to them.',
    ctaLabel: 'Open the hub',
    // TODO(owner): hub URL, or leave undefined and the button stays hidden.
    href: GAMEHUB_URL,
    diagramLabel: 'Three external game providers connect through one hub to a phone, free for players.',
    providerLabel: 'Provider',
    hubNodeLabel: 'Hub',
    phoneLabel: 'free',
  },
  ui: {
    title: 'Game UI Showcase',
    body: 'The interface pieces behind the games, documented in the same place as the design bibles.',
    specimens: ['Health bar', 'Inventory', 'Dialogue', 'Buttons'],
    specimenLabels: {
      hp: 'HP',
      name: 'Name',
      primary: 'Primary',
      secondary: 'Secondary',
      disabled: 'Disabled',
    },
    ctaLabel: 'See the UI and the design bibles',
    href: GAME_UI_URL,
  },
  closing: {
    text: 'In ideation + Design bibles + Hub + UI',
    line: 'Games, and where each one really stands.',
    linkLabel: 'Read the design bibles',
    href: BIBLE_INDEX_URL,
  },
}
