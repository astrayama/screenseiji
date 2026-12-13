'use client'

import { useEffect, useRef, useState } from 'react'
import { Minus, Plus, Sparkles, X, ZapOff } from 'lucide-react'
import { useMotionPreference } from '@/hooks/useMotionPreference'
import { cn } from '@/lib/utils'

const SIZES = ['16px', '18px', '20px'] as const
const LABELS = ['A', 'A+', 'A++'] as const

/** Remembered between pages and visits; app/layout.tsx applies it before first paint. */
export const TEXT_SIZE_KEY = 'screensage:text-size'

// The footer's "Accessibility" link opens the panel through this event.
const OPEN_EVENT = 'screensage:open-accessibility'

/** A link-styled button (for the footer) that opens the accessibility panel. */
export function OpenAccessibilityButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      Accessibility
    </button>
  )
}

const ROUND_BUTTON =
  'flex h-11 w-11 items-center justify-center rounded-xl bg-glow text-plum-900 transition-colors hover:bg-blush disabled:opacity-40'

function savedSizeIndex() {
  try {
    const saved = localStorage.getItem(TEXT_SIZE_KEY)
    const i = SIZES.indexOf(saved as (typeof SIZES)[number])
    return i < 0 ? 0 : i
  } catch {
    return 0
  }
}

// Opened from the footer. Nothing floats over the page until it's asked for,
// so the corner stays free for thumbs.
export default function AccessibilityPanel() {
  const { reduced, toggle } = useMotionPreference()
  const [sizeIdx, setSizeIdx] = useState(0)
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const openPanel = () => {
      openerRef.current = document.activeElement as HTMLElement | null
      setSizeIdx(savedSizeIndex())
      setOpen(true)
      // Move focus into the panel so keyboard users land where they asked to go.
      requestAnimationFrame(() => panelRef.current?.querySelector('button')?.focus())
    }
    window.addEventListener(OPEN_EVENT, openPanel)
    return () => window.removeEventListener(OPEN_EVENT, openPanel)
  }, [])

  const close = () => {
    setOpen(false)
    openerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      openerRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const changeSize = (delta: number) => {
    const next = Math.max(0, Math.min(SIZES.length - 1, sizeIdx + delta))
    setSizeIdx(next)
    document.documentElement.style.setProperty('--user-font-size', SIZES[next])
    try {
      localStorage.setItem(TEXT_SIZE_KEY, SIZES[next])
    } catch {
      // Private mode: the size still applies to this page.
    }
  }

  if (!open) return null

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Accessibility options"
      className="fixed bottom-5 right-5 z-50 flex w-56 flex-col gap-3 rounded-2xl border border-mist bg-cloud p-4 shadow-float"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-plum-900">Accessibility</p>
        <button type="button" onClick={close} aria-label="Close accessibility options" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-plum-700 hover:bg-glow hover:text-plum-900">
          <X size={16} aria-hidden />
        </button>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-pressed={reduced}
        className={cn(
          'flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold transition-colors',
          reduced ? 'bg-blush text-plum-900' : 'bg-glow/70 text-plum-700 hover:text-plum-900',
        )}
      >
        {reduced ? <ZapOff size={14} aria-hidden /> : <Sparkles size={14} aria-hidden />}
        {reduced ? 'Motion off' : 'Motion on'}
      </button>

      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={() => changeSize(-1)} disabled={sizeIdx === 0} aria-label="Smaller text" className={ROUND_BUTTON}>
          <Minus size={14} aria-hidden />
        </button>
        <span className="text-sm font-bold text-plum-700" aria-live="polite">
          <span className="sr-only">Text size </span>
          {LABELS[sizeIdx]}
        </span>
        <button type="button" onClick={() => changeSize(1)} disabled={sizeIdx === SIZES.length - 1} aria-label="Larger text" className={ROUND_BUTTON}>
          <Plus size={14} aria-hidden />
        </button>
      </div>
    </div>
  )
}
