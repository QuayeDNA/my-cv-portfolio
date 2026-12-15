import type { ReactNode } from 'react'

export type SectionId =
  | 'hello'
  | 'work'
  | 'games'
  | 'about'
  | 'resume'
  | 'contact'

export type Section = {
  id: SectionId
  label: string
  stock: string
  ink: string
  marquee: string
}

export const SECTIONS: Section[] = [
  {
    id: 'hello',
    label: 'Hello',
    stock: '#2f44b8',
    ink: '#f1ede2',
    marquee: 'Hello, I’m Dave',
  },
  {
    id: 'work',
    label: 'Work',
    stock: '#d9a21b',
    ink: '#1b1722',
    marquee: 'Pull one out',
  },
  {
    id: 'games',
    label: 'Games',
    stock: '#2e6b4f',
    ink: '#f1ede2',
    marquee: 'Games, named the way they feel',
  },
  {
    id: 'about',
    label: 'About',
    stock: '#e3a6a0',
    ink: '#1b1722',
    marquee: 'Most problems don’t stay inside one discipline',
  },
  {
    id: 'resume',
    label: 'Resume',
    stock: '#e2e0d8',
    ink: '#1b1722',
    marquee: 'Open to remote, hybrid, and on-site work',
  },
  {
    id: 'contact',
    label: 'Contact',
    stock: '#b3301f',
    ink: '#f1ede2',
    marquee: 'Take one',
  },
]

export type SectionContent = Partial<Record<SectionId, ReactNode>>

export const DEFAULT_SECTION: SectionId = 'hello'

export function isSectionId(value: string): value is SectionId {
  return SECTIONS.some((section) => section.id === value)
}

export function sectionIndex(id: SectionId): number {
  return SECTIONS.findIndex((section) => section.id === id)
}

export function sectionAt(index: number): Section {
  const total = SECTIONS.length
  return SECTIONS[((index % total) + total) % total]
}

export function nextSection(id: SectionId): Section {
  return sectionAt(sectionIndex(id) + 1)
}
