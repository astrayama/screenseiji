import { Sparkle } from '@/components/brand/SkyArt'
import Contact from '@/components/home/Contact'
import JoinJourney from '@/components/home/JoinJourney'
import { CONTAINER } from '@/components/ui'
import { cn } from '@/lib/utils'

// Blush glowing down from the top centre.
const SKY =
  'radial-gradient(ellipse 60% 75% at 50% 0%, rgba(242,205,227,0.95), transparent 75%),' +
  'linear-gradient(180deg, #F3D9E8 0%, #F2DDEA 100%)'

/** The page's one closing moment: the mailing list, with a note to Isa folded beside it. */
export default function StayInTouch() {
  return (
    <section id="contact" aria-labelledby="journey-title" className="relative overflow-hidden py-14 sm:py-20" style={{ background: SKY }}>
      <Sparkle className="left-[8%] top-8 h-5 w-5 text-cloud sm:left-[11%] sm:h-6 sm:w-6" twinkle />
      <div className={cn(CONTAINER, 'relative grid gap-12 lg:grid-cols-2 lg:gap-16')}>
        <JoinJourney />
        <div className="border-t border-plum-900/10 pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
          <Contact />
        </div>
      </div>
    </section>
  )
}
