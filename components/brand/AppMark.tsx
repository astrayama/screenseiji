import { Hand, Hourglass, MoonStar, Sprout, Waves, Wind, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/** A tarot card with a sparkle on it, in lucide's style (Arcana, and the hero's Tarot door). */
export function TarotCardIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M12 7.5c.4 2.1 1.4 3.1 3.5 3.5-2.1.4-3.1 1.4-3.5 3.5-.4-2.1-1.4-3.1-3.5-3.5 2.1-.4 3.1-1.4 3.5-3.5Z" />
    </svg>
  )
}

// Each app's mark is the idea it's named for: the world tree, the arcana,
// the moon, a hand casting light, the flow of impermanence, the right moment, breath.
const MARKS: Record<string, LucideIcon | typeof TarotCardIcon> = {
  yggdrasil: Sprout,
  arcana: TarotCardIcon,
  cartaluna: MoonStar,
  lumenwright: Hand,
  anicca: Waves,
  kairos: Hourglass,
  sunya: Wind,
}

/** The app's mark in a tinted circle. Decorative: the app's name is always next to it. */
export default function AppMark({ id, tint, className, size = 22 }: { id: string; tint: string; className?: string; size?: number }) {
  const Mark = MARKS[id] ?? MoonStar
  return (
    <span aria-hidden className={cn('flex shrink-0 items-center justify-center rounded-full text-plum-900', tint, className)}>
      <Mark size={size} strokeWidth={1.75} />
    </span>
  )
}
