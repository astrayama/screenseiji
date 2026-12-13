'use client'

import { useState } from 'react'
import Image from 'next/image'
import Modal from '@/components/Modal'
import ProjectInquiryForm from '@/components/studio/ProjectInquiryForm'
import Fit from '@/components/home/Fit'
import { Testimonials } from '@/components/Proof'
import { studioTestimonials } from '@/lib/proof'
import { CloudBand } from '@/components/brand/SkyArt'
import { CALM_BUTTON, CALM_H2, CONTAINER, TEXT_LINK } from '@/components/ui'
import { build } from '@/lib/home-content'
import { track } from '@/lib/track'
import { cn } from '@/lib/utils'
import arcanaShot from '@/public/work/arcana.jpg'
import formlessShot from '@/public/work/formless-guide.jpg'

const SHOTS = { arcana: arcanaShot, formless: formlessShot }

// Websites for small businesses, by Screen Sage Studios — in the calm skin:
// cloud white, Nunito headings, thin lilac rules. One thing carries over from
// the sky so it reads as the same studio in a quieter room: the cloud edge it
// steps out of. /studio has the full pitch.
export default function Build() {
  const [formOpen, setFormOpen] = useState(false)

  const openForm = () => {
    track('studio_inquiry_open', { location: 'home' })
    setFormOpen(true)
  }

  return (
    <section id="build" aria-labelledby="build-title" className="relative border-b border-mist bg-cloud pb-10 pt-24 sm:pb-20 sm:pt-32">
      {/* The sky's cloud edge, flipped, so the band reads as stepping out of the clouds */}
      <CloudBand className="bottom-auto! top-0 h-20 -scale-y-100 opacity-70 sm:h-28" />
      <div className={cn(CONTAINER, 'relative grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-x-14 lg:gap-y-7')}>
        <div>
          <h2 id="build-title" className={CALM_H2}>{build.title}</h2>
          <p className="mt-4 max-w-[60ch] text-base leading-7 text-plum-700 sm:text-[1.0625rem] sm:leading-[1.75]">
            <Fit short={build.short} long={build.lead} />
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {build.work.map(work => {
            const external = work.href.startsWith('http')
            return (
              <li key={work.name}>
                <a
                  href={work.href}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="group grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] items-center gap-4 sm:block"
                >
                  <Image
                    src={SHOTS[work.image]}
                    alt={`${work.name} website`}
                    sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 120px"
                    placeholder="blur"
                    className="aspect-[16/10] w-full rounded-lg border border-mist object-cover transition-opacity group-hover:opacity-90"
                  />
                  <span className="block sm:mt-3">
                    <span className="block text-lg font-bold text-plum-900 group-hover:underline">{work.name}</span>
                    <span className="mt-1 block text-sm leading-6 text-plum-700">
                      <span className="font-bold text-plum-900">{work.kind}.</span>{' '}
                      <Fit short={work.short} long={work.description} />
                    </span>
                  </span>
                </a>
              </li>
            )
          })}
          <li className="text-sm leading-6 text-plum-700 sm:col-span-2">{build.thisSite}</li>
        </ul>

        <div>
          <div className="flex flex-col items-center gap-x-5 gap-y-3 sm:flex-row">
            <button type="button" onClick={openForm} className={cn(CALM_BUTTON, 'w-full py-3.5 sm:w-auto')}>
              {build.cta}
            </button>
            <a href="/studio" className={cn(TEXT_LINK, 'hidden text-[0.9375rem] sm:inline')}>
              {build.more}
            </a>
          </div>
          <p className="mt-3 max-w-[60ch] text-center text-sm leading-6 text-plum-700 sm:text-left">
            {build.note}{' '}
            <a href="/studio" className={cn(TEXT_LINK, 'sm:hidden')}>
              {build.moreShort}
            </a>
          </p>
          <Testimonials items={studioTestimonials.slice(0, 2)} tone="calm" className="mt-8" />
        </div>
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} meta="Screen Sage Studios" title={build.cta} size="lg" tone="studio">
        <ProjectInquiryForm />
      </Modal>
    </section>
  )
}
