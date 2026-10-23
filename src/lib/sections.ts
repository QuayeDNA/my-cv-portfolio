import type { ReactNode } from 'react'

export type SectionId =
  | 'hello'
  | 'work'
  | 'play'
  | 'about'
  | 'resume'
  | 'contact'

export type Section = {
  id: SectionId
  label: string
  stock: string
  ink: string
}

export const SECTIONS: Section[] = [
  { id: 'hello', label: 'Hello', stock: 'var(--color-carbon)', ink: 'var(--color-bone)' },
  { id: 'work', label: 'Work', stock: 'var(--color-folder)', ink: 'var(--color-ink)' },
  { id: 'play', label: 'Play', stock: 'var(--color-ledger)', ink: 'var(--color-bone)' },
  { id: 'about', label: 'About', stock: 'var(--color-index)', ink: 'var(--color-ink)' },
  { id: 'resume', label: 'Resume', stock: 'var(--color-tracing)', ink: 'var(--color-ink)' },
  { id: 'contact', label: 'Contact', stock: 'var(--color-pad)', ink: 'var(--color-bone)' },
]

export const PATHS: Record<SectionId, string> = {
  hello: '/',
  work: '/work',
  play: '/play',
  about: '/about',
  resume: '/resume',
  contact: '/contact',
}

export const TITLES: Record<SectionId, string> = {
  hello: 'David Quaye — software, design and games from Accra',
  work: 'Work — David Quaye',
  play: 'Play — David Quaye',
  about: 'About — David Quaye',
  resume: 'Resume — David Quaye',
  contact: 'Contact — David Quaye',
}

export const MARQUEE_LINES: Record<SectionId, string> = {
  hello: 'Software, design and games from Accra',
  work: 'Selected work, filed and labelled',
  play: 'Games, prototypes and practice',
  about: 'A different vantage point',
  resume: 'The short version of a longer story',
  contact: 'Say hello — quayedavid245@gmail.com',
}

export type SectionContent = Partial<Record<SectionId, ReactNode>>

export function pathToSection(pathname: string): SectionId {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return (Object.keys(PATHS) as SectionId[]).find((id) => PATHS[id] === clean) ?? 'hello'
}

export function sectionIndex(id: SectionId): number {
  return SECTIONS.findIndex((s) => s.id === id)
}
