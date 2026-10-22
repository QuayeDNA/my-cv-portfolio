import { useSyncExternalStore } from 'react'

type Listener = () => void

const listeners = new Set<Listener>()
let current = typeof window !== 'undefined' ? window.location.pathname : '/'

function emit() {
  for (const listener of listeners) listener()
}

function handlePop() {
  current = window.location.pathname
  emit()
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', handlePop)
}

function subscribe(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return current
}

export function navigate(path: string, replace = false) {
  if (path === current) return
  const apply = () => {
    if (replace) window.history.replaceState(null, '', path)
    else window.history.pushState(null, '', path)
    current = path
    emit()
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => unknown
  }
  if (!reduce && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(apply)
  } else {
    apply()
  }
}

export function usePathname() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
