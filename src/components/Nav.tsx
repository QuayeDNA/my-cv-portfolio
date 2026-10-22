import { useCallback, useMemo } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { NavContext, useNav } from '../lib/nav'
import { PATHS, pathToSection } from '../lib/sections'
import type { SectionId } from '../lib/sections'
import { navigate, usePathname } from '../lib/router'

export function NavProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const active = pathToSection(pathname)
  const navigateTo = useCallback((id: SectionId) => {
    navigate(PATHS[id])
  }, [])
  const value = useMemo(() => ({ active, navigateTo }), [active, navigateTo])
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>
}

type CabinetLinkProps = {
  to: SectionId
  children: ReactNode
  className?: string
}

export function CabinetLink({ to, children, className }: CabinetLinkProps) {
  const { navigateTo } = useNav()
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return
    }
    event.preventDefault()
    navigateTo(to)
  }
  return (
    <a href={PATHS[to]} onClick={onClick} className={className}>
      {children}
    </a>
  )
}
