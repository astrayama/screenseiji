'use client'

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react'

interface MotionCtx {
  reduced: boolean
  toggle: () => void
}

const Ctx = createContext<MotionCtx>({ reduced: false, toggle: () => {} })

const QUERY = '(prefers-reduced-motion: reduce)'
const MOTION_KEY = 'screensage:motion'

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

export function MotionPreferenceProvider({ children }: { children: React.ReactNode }) {
  const systemReduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
  // null = follow the OS setting; the accessibility panel toggle overrides it,
  // and the choice is remembered between pages (read before first paint in app/layout.tsx).
  const [override, setOverride] = useState<boolean | null>(null)
  // Read after hydration so the server and first client render agree.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(MOTION_KEY)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of a stored choice
      if (saved === 'off' || saved === 'on') setOverride(saved === 'off')
    } catch {
      // No storage: follow the OS setting.
    }
  }, [])
  const reduced = override ?? systemReduced

  // CSS animations (the sky's sparkles and hearts) can't read this context,
  // so mirror it on <html> for globals.css.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-reduced-motion', reduced)
  }, [reduced])

  const toggle = () => {
    const next = !reduced
    setOverride(next)
    try {
      localStorage.setItem(MOTION_KEY, next ? 'off' : 'on')
    } catch {
      // Private mode: the choice still holds for this page.
    }
  }

  return (
    <Ctx.Provider value={{ reduced, toggle }}>
      {children}
    </Ctx.Provider>
  )
}

export function useMotionPreference() {
  return useContext(Ctx)
}
