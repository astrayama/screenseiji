import type { Testimonial } from '@/lib/proof'
import { sampleReading } from '@/lib/proof'
import { cn } from '@/lib/utils'

// Quotes and a sample reading beside the prices. Each renders nothing until
// lib/proof.ts has real words in it.

/** One to three short quotes. `calm` is the Studio's skin (no serif, no italics). */
export function Testimonials({ items, tone = 'brand', className }: { items: Testimonial[]; tone?: 'brand' | 'calm'; className?: string }) {
  if (items.length === 0) return null
  return (
    <ul className={cn('grid gap-4', items.length > 1 && 'sm:grid-cols-2', className)}>
      {items.slice(0, 3).map(item => (
        <li key={item.quote}>
          <figure>
            <blockquote
              className={cn(
                'text-plum-900',
                tone === 'calm' ? 'text-[0.9375rem] font-semibold leading-7' : 'font-display text-[1.375rem] italic leading-snug',
              )}
            >
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-2 text-sm text-plum-700">
              {item.name}
              {item.context && <span> · {item.context}</span>}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}

/** A short excerpt from a real written reading, for /tarot. */
export function SampleReading({ className }: { className?: string }) {
  if (!sampleReading) return null
  return (
    <figure className={cn('rounded-[1.375rem] border border-mist bg-cloud/70 p-6 sm:p-8', className)}>
      <figcaption className="text-sm font-bold text-plum-900">
        From a written reading · “{sampleReading.question}”
        <span className="mt-1 block font-semibold text-plum-500">{sampleReading.cards.join(' · ')}</span>
      </figcaption>
      <blockquote className="mt-4 max-w-[65ch] font-display text-[1.375rem] leading-relaxed text-plum-900">
        {sampleReading.excerpt}
      </blockquote>
    </figure>
  )
}
