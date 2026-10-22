import { createContext, useContext } from 'react'
import type { SectionId } from './sections'

export type Nav = {
  active: SectionId
  navigateTo: (id: SectionId) => void
}

export const NavContext = createContext<Nav | null>(null)

export function useNav(): Nav {
  const ctx = useContext(NavContext)
  if (!ctx) throw new Error('useNav must be used within a NavProvider')
  return ctx
}
