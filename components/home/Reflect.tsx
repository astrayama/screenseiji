import { Sparkle } from '@/components/brand/SkyArt'
import { Testimonials } from '@/components/Proof'
import Fit from '@/components/home/Fit'
import { CONTAINER, H2, TEXT_LINK } from '@/components/ui'
import { reflect } from '@/lib/home-content'
import { tarotTestimonials } from '@/lib/proof'
import { cn } from '@/lib/utils'

// Blush in the top-left corner, fading through glow to lilac.
const SKY =
  'radial-gradient(ellipse 60% 70% at 0% 0%, rgba(246,205,227,0.95), transparent 70%),' +
  'radial-gradient(ellipse 50% 60% at 100% 100%, rgba(221,184,228,0.6), transparent 70%),' +
  'linear-gradient(135deg, #F8E3EF 0%, #F9EEF4 55%, #F1E3F1 100%)'

/** The four-pointed star from the sky, small, for the middle of each card's face. */
function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 0C12.7 6.6 17.4 11.3 24 12 17.4 12.7 12.7 17.4 12 24 11.3 17.4 6.6 12.7 0 12 6.6 11.3 11.3 6.6 12 0Z" />
    </svg>
  )
}

// The three readings as three upright tarot cards: the price is on the face,
// and each card opens its own order form on /tarot.
export default function Reflect() {
  return (
    <section id="reflect" aria-labelledby="reflect-title" className="relative overflow-hidden py-12 sm:py-20" style={{ background: SKY }}>
      <Sparkle className="right-[8%] top-8 h-5 w-5 text-cloud lg:left-[44%] lg:right-auto" twinkle />
      <div className={cn(CONTAINER, 'relative grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-x-14')}>
        <div>
          <h2 id="reflect-title" className={cn(H2, 'lg:text-[2.875rem]')}>{reflect.title}</h2>
          <p className="mt-4 max-w-[52ch] text-base leading-7 text-plum-700 sm:text-[1.0625rem] sm:leading-[1.75]">
            <Fit short={reflect.short} long={reflect.lead} />
          </p>
          <Testimonials items={tarotTestimonials.slice(0, 1)} className="mt-8 hidden lg:grid" />
        </div>

        <div>
          <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {reflect.prices.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`/tarot?reading=${item.id}#tarot`}
                  aria-label={`${item.label} reading, ${item.price}: ${item.detail}`}
                  className={cn(
                    'tarot-face lift flex aspect-[5/8] flex-col items-center justify-between rounded-[1.125rem] bg-cloud px-2 py-4 text-center text-plum-900 shadow-card sm:rounded-[1.375rem] sm:px-4 sm:py-7',
                    i === 1 && 'sm:-translate-y-3',
                  )}
                >
                  <span className="font-display text-lg font-medium italic sm:text-[1.625rem]">{item.label}</span>
                  <span className="flex flex-col items-center gap-2 sm:gap-3">
                    <Star className="h-3 w-3 text-orchid sm:h-4 sm:w-4" />
                    <span className="whitespace-nowrap font-display text-[1.625rem] font-semibold leading-none tabular-nums sm:text-[2.25rem] xl:text-[2.75rem]">{item.price}</span>
                  </span>
                  <span className="text-pretty text-xs leading-snug text-plum-700 sm:text-sm">
                    <Fit short={item.short} long={item.detail} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.9375rem] text-plum-700 lg:justify-start">
            <span>{reflect.pick}</span>
            <a href="/tarot#how-it-works" className={cn(TEXT_LINK, 'inline-flex min-h-11 items-center')}>
              {reflect.how}
            </a>
          </p>
          <Testimonials items={tarotTestimonials.slice(0, 1)} className="mt-6 lg:hidden" />
        </div>
      </div>
    </section>
  )
}
