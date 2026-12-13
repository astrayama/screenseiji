import { Wordmark } from '@/components/brand/SBadge'
import { CloudBand, Sparkle } from '@/components/brand/SkyArt'
import { OpenAccessibilityButton } from '@/components/AccessibilityPanel'
import { offerings, reviewsSite, socialLinks, storeLink, type SocialLink } from '@/lib/data'
import { cn } from '@/lib/utils'

// Every page links to every main page from here — the paths search engines
// follow — and to the brand's profiles (rel="me": they're the same entity).
// Each social appears once, here, rather than in a section of the home page.

const [gumroad, kofi] = socialLinks.shop

const PAGES_NAV = [
  { label: 'About', href: '/about' },
  { label: offerings.apps.name, href: offerings.apps.href },
  { label: offerings.tarot.name, href: offerings.tarot.href },
  { label: offerings.websites.name, href: offerings.websites.href },
  { label: 'Reviews', href: reviewsSite.url, external: true },
  { label: 'Side Quests', href: '/side-quests' },
  { label: 'Shop', href: storeLink('footer'), external: true },
]

const SOCIALS: SocialLink[] = [...socialLinks.content, ...socialLinks.listen]

// Every link is at least 44px tall, for thumbs.
const LINK = 'inline-flex min-h-11 items-center underline decoration-1 underline-offset-[5px] transition-colors hover:text-plum-900'

function externalRel(link: SocialLink) {
  return link.profile ? 'me noopener noreferrer' : 'noopener noreferrer'
}

export default function SiteFooter() {
  return (
    <footer
      className="relative overflow-hidden px-5 pb-36 pt-14 text-center sm:pb-44"
      style={{ background: 'linear-gradient(180deg, #F6E8F3 0%, #F5DDEC 55%, #F3D5E8 100%)' }}
    >
      <CloudBand className="h-56 sm:h-72" />
      <Sparkle className="right-[16%] top-10 h-6 w-6 text-cloud" twinkle />
      <Sparkle className="left-[18%] top-28 hidden h-4 w-4 text-cloud sm:block" twinkle style={{ animationDelay: '1.5s' }} />

      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hash link to the home page's top */}
        <a href="/#home" className="inline-block transition-opacity hover:opacity-80">
          <Wordmark size={44} className="text-[2rem]" />
        </a>
        <p className="mt-3 font-display text-xl italic text-plum-900">Thanks for stopping by.</p>

        <nav aria-label="Site" className="mt-7">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 text-[0.9375rem] font-bold text-plum-900">
            {PAGES_NAV.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-flex min-h-11 items-center decoration-[1.5px] underline-offset-[5px] hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul aria-label="Screen Sage elsewhere" className="mt-4 flex flex-wrap items-center justify-center gap-x-5 text-[0.9375rem] text-plum-700">
          {SOCIALS.map(link => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel={externalRel(link)} className={LINK}>
                {link.shortLabel ?? link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 text-sm text-plum-700">
          <a href={kofi.href} target="_blank" rel={externalRel(kofi)} className={LINK}>
            <span className="sm:hidden">Ko-fi</span>
            <span className="hidden sm:inline">Support me on Ko-fi</span>
          </a>
          <a href={gumroad.href} target="_blank" rel={externalRel(gumroad)} className={LINK}>Gumroad</a>
          <a href="/sanctum" className={LINK}>The Sanctum</a>
          <OpenAccessibilityButton className={cn(LINK, 'cursor-pointer')} />
          <a href="/privacy" className={LINK}>Privacy</a>
          <p className="w-full py-3 sm:w-auto">© {new Date().getFullYear()} Screen Sage Studios · @screenseiji</p>
        </div>
      </div>
    </footer>
  )
}
