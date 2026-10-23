import type { SectionId } from './lib/sections'

export type Fact = {
  label: string
  value: string
}

export type SectionLink = {
  label: string
  to: SectionId
}

export type Project = {
  name: string
  field: string
  year: string
  role: string
  problem: string
  fix: string
  outcome: string
}

export type PlayItem = {
  name: string
  kind: string
  note: string
}

export type Principle = {
  title: string
  note: string
}

export type ExperienceEntry = {
  role: string
  period: string
  note: string
}

export type EducationEntry = {
  qualification: string
  institution: string
}

export type Social = {
  label: string
  href: string
}

export const EMAIL = 'quayedavid245@gmail.com'

export const PROFILE = {
  firstName: 'David',
  lastName: 'Quaye',
  handle: 'QuayeDNA',
  tagline: 'Three trades, one habit.',
  location: 'Accra, Ghana',
  timeZone: 'GMT',
}

export const HELLO = {
  label: 'Folder 01 / 06 — Hello',
  docket: 'Accra, Ghana · GMT',
  plate: {
    glyph: 'Q',
    caption: 'QuayeDNA',
    note: 'Specimen, 2026',
    alt: 'Wordmark specimen: a cropped Q set in Funnel Display, bone on carbon.',
  },
  lead: 'I am David Quaye. I design and build software, interfaces and games from Accra: three trades, one habit. Start with the person in front of the thing, then earn the tool.',
  links: [
    { label: 'See selected work', to: 'work' },
    { label: 'Start a conversation', to: 'contact' },
  ] satisfies SectionLink[],
  facts: [
    { label: 'Based', value: 'Accra, Ghana' },
    { label: 'Works in', value: 'Software, design and games' },
    { label: 'Status', value: 'Open to remote, hybrid and on-site' },
  ] satisfies Fact[],
  note: {
    label: 'Where it starts',
    paragraphs: [
      'A trader in Accra closes her stall at dusk. The last customer of the day pays by mobile money, holds up a phone with the confirmation on it, and walks away with the goods. She has the message on her own phone too — amount, reference, network — but messages can be forwarded and screenshots can be made, so what she is really doing is deciding whether to trust a sentence she cannot check. Most days it holds. The days it does not, she has already handed over the goods.',
      'That gap — a person doing something honest, and the tool failing to meet her — is where I work. A payment should be checkable on the phone that received it. A lesson should begin with the lesson. A game should be playable before it is explainable. If the first screen has to explain the tool, the tool is not finished.',
      'I work from Accra as an independent product engineer and designer, which is a long way of saying I take a problem from the first sketch to the shipped build. Not because range is impressive on its own, but because the seams between software, interface and game work are where products usually go wrong: a decision that costs nothing on paper is expensive in code, and a shortcut in the build surfaces as friction on screen.',
    ],
  },
}

export const WORK = {
  label: 'Folder 02 / 06 — Work',
  title: 'Selected work',
  lead: 'Three projects follow. They differ in size and stack — a Kotlin app, a Node API, a React product — but they share one test: what happens at the moment someone depends on the thing.',
  projects: [
    {
      name: 'MomoBridge',
      field: 'Mobile money verification',
      year: '2026',
      role: 'Product design, Android',
      problem:
        'A merchant hands over goods on the strength of a payment message she cannot verify. Messages can be forwarded, and screenshots can be made.',
      fix:
        'An Android app that reads the payment message on the merchant’s own phone, parses it locally and answers a claim over a stateless relay. No central ledger; the phone is the source of truth.',
      outcome:
        'A payment is confirmed, already claimed or expired before the customer leaves the counter.',
    },
    {
      name: 'Commerce backend',
      field: 'Commerce API',
      year: '2025–26',
      role: 'Backend architecture, API',
      problem:
        'Three storefront brands needed to behave like one business without becoming three codebases.',
      fix:
        'One Express 5 and MongoDB API with brand-aware storefronts, a single order model, wallet, commissions and referrals.',
      outcome:
        'Orders and payouts reconcile in one place, and Paystack webhooks are treated as the truth.',
    },
    {
      name: 'CyberGuidance',
      field: 'Student wellbeing',
      year: '2024–26',
      role: 'Front-end, product design',
      problem:
        'One system, three users — students, counselors and admins — each needing a different first screen.',
      fix:
        'Role-specific entry points on one front end, with booking, chat, audio and video in the same product.',
      outcome:
        'A student can find a counselor and book a session without leaving the flow.',
    },
  ] satisfies Project[],
}

export const PLAY = {
  label: 'Folder 03 / 06 — Play',
  title: 'Play',
  lead: 'Play is where I keep the work with no client and no deadline.',
  items: [
    {
      name: 'GameHub Mobile',
      kind: 'Games portal, 2026',
      note: 'A mobile-first games portal: 400+ free-to-play games from the FreeToGame API, genre browsing, search and detail pages. When the API is unavailable it falls back to local data and a CORS proxy — a games site that shows a spinner is not a games site.',
    },
    {
      name: 'Godot shader studies',
      kind: 'Shader experiments, 2023',
      note: 'Small experiments in light, colour and motion for Godot objects. They never need to become products; they are practice, the way scales are practice.',
    },
  ] satisfies PlayItem[],
}

export const ABOUT = {
  label: 'Folder 04 / 06 — About',
  title: 'About',
  lead: 'I work from Accra. That is a fact about the work, not a limitation on it.',
  portrait: {
    monogram: 'DQ',
    caption: 'Portrait · 3:4',
  },
  paragraphs: [
    'The city is full of people building around constraints richer markets get to ignore: power that goes off, mobile-first everything, payments that arrive as SMS, phones that get shared. Designing here teaches you to subtract. If a screen only works on a fast connection with a card on file, it does not work here — and usually it did not need to be that complicated anywhere else either.',
    'I studied computer science at the University of Ghana, built product surfaces at Studio Fold from 2020 to 2022, led design at Nyansapo through 2023, and have worked independently since. That is the structure that lets me keep the code, the interface and the game in the same pair of hands. The range is not a personality trait. It is a way of keeping the seams visible.',
  ],
  principles: [
    {
      title: 'Subtract first.',
      note: 'The best version of MoMoBridge had no server. Most products arrive carrying features that exist because a competitor has them, not because a person needs them.',
    },
    {
      title: 'Make the moment trustworthy.',
      note: 'A confirmation is not a notification. The person on the other side needs to know the thing happened — not that the system tried.',
    },
    {
      title: 'Own the seam.',
      note: 'Design and code are not two phases. The decisions that matter live where they meet: the parser’s error state, the empty wallet, the video call that drops.',
    },
  ] satisfies Principle[],
}

export const RESUME = {
  label: 'Folder 05 / 06 — Resume',
  title: 'Resume',
  lead: 'The short version: I have been building software for the web and for phones since 2020, first inside teams, then on my own.',
  downloadLabel: 'Download Resume (PDF)',
  experience: [
    {
      role: 'Independent product engineer & designer',
      period: '2023 to now',
      note: 'Products taken from research through interface to deployed build, across software, design and games.',
    },
    {
      role: 'Nyansapo — Design lead',
      period: '2022 to 2023',
      note: 'Learning tools for secondary students. A feature nobody reaches is the same as a feature that does not exist.',
    },
    {
      role: 'Studio Fold — Front-end developer',
      period: '2020 to 2022',
      note: 'Product surfaces for early-stage teams across West Africa. Much of the work was deciding what not to put on the screen.',
    },
  ] satisfies ExperienceEntry[],
  education: [
    {
      qualification: 'BSc Computer Science',
      institution: 'University of Ghana, Legon.',
    },
  ] satisfies EducationEntry[],
  skills:
    'TypeScript, React and Node for most of the web; Kotlin when the problem lives on a phone; Godot when it needs to move. Systems design, interaction design and visual design underneath all of it.',
}

export const CONTACT = {
  label: 'Folder 06 / 06 — Contact',
  title: 'Say hello',
  intro:
    'If you are building something and the hard part is not the idea but the moment a person has to trust it, write to me. Tell me what is in the way and who it is in the way for.',
  email: EMAIL,
  details: [
    'Open to remote, hybrid and on-site work.',
    'Based in Accra, Ghana · GMT.',
    'I answer within a day or two.',
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/QuayeDNA' },
  ] satisfies Social[],
  downloadLabel: 'Download Resume (PDF)',
}
