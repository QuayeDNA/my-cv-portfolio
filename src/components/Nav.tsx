import { useCallback, useMemo } from 'react'
import type { ReactNode } from 'react'
import { NavContext } from '../lib/nav'
import { replaceHash, useHash } from '../lib/router'
import { DEFAULT_SECTION, isSectionId } from '../lib/sections'
import type { SectionId } from '../lib/sections'

export function NavProvider({ children }: { children: ReactNode }) {
  const hash = useHash()
  const active = isSectionId(hash) ? hash : DEFAULT_SECTION
  const navigateTo = useCallback(
    (id: SectionId) => {
      if (id === active) return
      replaceHash(id)
    },
    [active],
  )
  const value = useMemo(() => ({ active, navigateTo }), [active, navigateTo])
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>
}
