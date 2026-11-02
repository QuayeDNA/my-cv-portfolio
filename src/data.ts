export type HeroVariant = {
  verb: string
  noun: string
  style: 0 | 1 | 2
}

export const HERO_VARIANTS: HeroVariant[] = [
  { verb: 'I build', noun: 'software.', style: 0 },
  { verb: 'I design', noun: 'interfaces.', style: 1 },
  { verb: 'I make', noun: 'games.', style: 2 },
]

export type ResumeRole = {
  year: string
  title: string
  org: string
  points: string[]
}

export const RESUME_ROLES: ResumeRole[] = [
  {
    year: '2025',
    title: 'Full-stack developer',
    org: 'Freelance, Sep 2025 to present',
    points: [
      'MomoBridge: an Android app and stateless relay that verifies mobile money payments with no backend database.',
      'Storefronts for three telecom brands on one shared API, and client sites for Shebre, Osuele, GG-Prosperity, and Ritafos.',
      'Founding developer of EduNexus.',
    ],
  },
  {
    year: '2024',
    title: 'Frontend developer',
    org: 'AmaliTech Ghana, Oct 2024 to Sep 2025',
    points: [
      'Production interfaces in Angular, React, and CMS platforms, with accessibility and SEO built in.',
      'B.Tech in Information Technology, Takoradi Technical University, completed 2025.',
    ],
  },
  {
    year: '2022',
    title: 'Teaching assistant, internship',
    org: 'IPMC, Accra, Aug to Nov 2022',
    points: ['React and Node.js teaching, code reviews, and debugging sessions.'],
  },
  {
    year: '2021',
    title: 'HND, Information Technology',
    org: 'Takoradi Technical University, 2021 to 2024',
    points: ['Second Class Upper.'],
  },
  {
    year: '2019',
    title: 'Graphic design teaching assistant',
    org: 'Kids Seminar Program, 2019 to 2020',
    points: ['Taught children design fundamentals with Adobe tools.'],
  },
]

export const RESUME_SUMMARY =
  'Full-stack developer building web, mobile, and client products for teams in Ghana and West Africa. I take work from interface design through implementation and deployment, with a focus on accessible, production-ready systems.'

export const RESUME_SKILLS = [
  'TypeScript',
  'React',
  'Next.js',
  'React Native',
  'Angular',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Tailwind CSS',
  'Kotlin',
  'Figma',
]

export const RESUME_FILE = '/resume/David-Quaye-Resume.pdf'

export const EMAIL = 'quayedavid245@gmail.com'

export const CONTACT_ROUTES = [
  { label: 'GitHub', href: 'https://github.com/QuayeDNA' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/quayedna' },
  { label: 'Write', href: `mailto:${EMAIL}` },
]
