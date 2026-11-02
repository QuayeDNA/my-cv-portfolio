import { useSyncExternalStore } from 'react'

type Listener = () => void

const listeners = new Set<Listener>()

function readHash() {
  if (typeof window === 'undefined') return ''
  return window.location.hash.replace(/^#/, '')
}

let current = readHash()

function emit() {
  for (const listener of listeners) listener()
}

function handleHashChange() {
  current = readHash()
  emit()
}

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', handleHashChange)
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

export function replaceHash(id: string) {
  const hash = `#${id}`
  if (typeof window === 'undefined' || window.location.hash === hash) return
  window.history.replaceState(null, '', hash)
  current = id
  emit()
}

export function useHash() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
