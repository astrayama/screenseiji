'use client'

import { useEffect, useState } from 'react'
import { CalendarDays, Check, PenLine, Video, type LucideIcon } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'
import Modal from '@/components/Modal'
import IntakeForm from '@/components/tarot/IntakeForm'
import BookingForm, { FORMAT_ICONS } from '@/components/tarot/BookingForm'
import { Sparkle } from '@/components/brand/SkyArt'
import { SampleReading, Testimonials } from '@/components/Proof'
import { tarotTestimonials } from '@/lib/proof'
import { BUTTON_OUTLINE, CARD, CONTAINER, EYEBROW, H2, H3, LEAD, TAG } from '@/components/ui'
import { intakePackages, liveReading, type IntakePackageId } from '@/lib/data'

const STEPS = [
  {
    title: 'Fill the intake form',
    body: 'Share your question in a short form right here. For a written reading, add anything else I should know.',
  },
  {
    title: 'Pay via secure Stripe link',
    body: 'After you send the form, one button takes you to Stripe to pay. Nothing is charged before that.',
  },
  {
    title: 'Receive or book',
    body: 'Written and video readings arrive within 48 hours. For a live reading, pick voice, video, or VR and a time on this page, and I confirm by email.',
  },
]

interface CardProps {
  icon: LucideIcon
  eyebrow: string
  title: string
  description: string
  details: string[]
  price: string
  priceUnit: string
  cta: string
  onCta: () => void
  index: number
  children?: React.ReactNode
}

function PackageCard({ icon: Icon, eyebrow, title, description, details, price, priceUnit, cta, onCta, index, children }: CardProps) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={cn(CARD, 'reveal flex h-full flex-col gap-5 p-6 sm:p-7', inView && 'reveal-in')}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-glow text-plum-900">
          <Icon size={18} aria-hidden />
        </span>
        <div className="text-right">
          <p className="font-display text-[2.5rem] font-semibold leading-none text-plum-900">{price}</p>
          <p className={cn(TAG, 'mt-1.5')}>{priceUnit}</p>
        </div>
      </div>
      <div>
        <h3 className={H3}>{title}</h3>
        <p className="mt-1 text-sm font-semibold text-plum-500">{eyebrow}</p>
        <p className="mt-2 text-[0.9375rem] leading-6 text-plum-700">{description}</p>
      </div>
      {details.length > 0 && (
        <ul className="flex flex-col gap-2">
          {details.map(d => (
            <li key={d} className="flex items-center gap-2 text-sm text-plum-700">
              <Check size={14} aria-hidden className="shrink-0 text-plum-500" />
              {d}
            </li>
          ))}
        </ul>
      )}
      {children}
      <div className="mt-auto pt-1">
        <button type="button" onClick={onCta} className={cn(BUTTON_OUTLINE, 'w-full sm:w-auto')}>
          {cta}
        </button>
      </div>
    </div>
  )
}

// The packages, the live-reading booking and how ordering works. Rendered on /tarot.
export default function Readings() {
  const [dialog, setDialog] = useState<IntakePackageId | 'live' | null>(null)
  const close = () => setDialog(null)
  const activePackage = dialog && dialog !== 'live' ? intakePackages[dialog] : null
  const { written, video } = intakePackages

  // The home page's tarot cards link here as /tarot?reading=written (video, live)
  // and open that reading's form straight away.
  useEffect(() => {
    const reading = new URLSearchParams(window.location.search).get('reading')
    if (reading !== 'written' && reading !== 'video' && reading !== 'live') return
    const frame = requestAnimationFrame(() => setDialog(reading))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section id="tarot" aria-labelledby="tarot-readings-title" className="relative pb-20 pt-16">
      <Sparkle className="right-[8%] top-14 h-5 w-5 text-orchid sm:right-[14%] sm:top-20 sm:h-6 sm:w-6" twinkle />
      <div className={CONTAINER}>
        <div className="max-w-2xl">
          <h2 id="tarot-readings-title" className={H2}>Choose your reading.</h2>
          <p className={cn(LEAD, 'mt-4')}>
            Three ways to have your cards read. Pick the one that suits you.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <PackageCard
            icon={PenLine}
            eyebrow={written.eyebrow}
            title={written.title}
            description={written.description}
            details={written.details}
            price={written.price}
            priceUnit={written.priceUnit}
            cta={written.cta}
            onCta={() => setDialog('written')}
            index={0}
          />
          <PackageCard
            icon={Video}
            eyebrow={video.eyebrow}
            title={video.title}
            description={video.description}
            details={video.details}
            price={video.price}
            priceUnit={video.priceUnit}
            cta={video.cta}
            onCta={() => setDialog('video')}
            index={1}
          />
          <PackageCard
            icon={CalendarDays}
            eyebrow={liveReading.eyebrow}
            title={liveReading.title}
            description={liveReading.description}
            details={[]}
            price={`${liveReading.tiers[0].price}–${liveReading.tiers.at(-1)!.price.replace('$', '')}`}
            priceUnit="by length"
            cta="Book a live reading"
            onCta={() => setDialog('live')}
            index={2}
          >
            <div>
              <p className="text-[0.8125rem] font-bold text-plum-900">You pick: voice, video, or VR.</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {liveReading.formats.map(f => {
                  const Icon = FORMAT_ICONS[f.id]
                  return (
                    <li
                      key={f.id}
                      className="inline-flex items-center gap-1.5 rounded-full bg-blush/70 px-3 py-1 text-xs font-bold text-plum-900"
                    >
                      <Icon size={12} aria-hidden />
                      {f.label}
                    </li>
                  )
                })}
              </ul>
              <ul className="mt-4 flex flex-col divide-y divide-mist border-y border-mist">
                {liveReading.tiers.map(t => (
                  <li key={t.id} className="flex items-center justify-between py-2 text-[0.8125rem] tabular-nums">
                    <span className="text-plum-700">{t.label}</span>
                    <span className="font-bold text-plum-900">{t.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </PackageCard>
        </div>

        <Testimonials items={tarotTestimonials} className="mt-10" />
        <SampleReading className="mt-10" />

        {/* How it works — the home page links here (/tarot#how-it-works) */}
        <div id="how-it-works" className="mt-10 scroll-mt-24 rounded-[1.375rem] border border-mist bg-cloud/60 p-6 sm:p-8">
          <p className={EYEBROW}>How it works</p>
          <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blush/70 font-display text-lg font-semibold text-plum-900">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[0.9375rem] font-bold text-plum-900">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-plum-700">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <Modal
        open={dialog !== null}
        onClose={close}
        meta={activePackage ? `${activePackage.eyebrow} · ${activePackage.price}` : liveReading.eyebrow}
        title={activePackage ? activePackage.title : 'Book a live reading'}
        size={dialog === 'live' ? 'lg' : 'md'}
      >
        {dialog === 'live' && <BookingForm />}
        {activePackage && <IntakeForm key={activePackage.id} pkg={activePackage} />}
      </Modal>
    </section>
  )
}
