'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Wordmark } from '@/components/brand/SBadge'
import { offerings, reviewsSite, storeLink } from '@/lib/data'

// Pages get their own links (each is a search landing page); home sections
// start with "/" so they also work from sub-pages like /side-quests.
// They're plain <a> on purpose: the browser handles "/#section" natively (smooth
// in-page scroll on the home page, a full load that lands on the section from
// elsewhere). Next's client router can double the hash ("/#watch#contact") on
// these, and a same-route <Link> wouldn't reset the Side Quests tab from #log.
// Reviews and Shop are their own sites, so they open in a new tab.
// Side Quests and the rest live in the footer.
interface NavLink {
  label: string
  href: string
  external?: boolean
}

// Names come from `offerings` (lib/data.ts), shared with the hero's doors and the footer.
const NAV: NavLink[] = [
  { label: offerings.videos.name,   href: offerings.videos.href },
  { label: 'Reviews',               href: reviewsSite.url, external: true },
  { label: offerings.apps.name,     href: offerings.apps.href },
  { label: offerings.tarot.name,    href: offerings.tarot.href },
  { label: offerings.websites.name, href: offerings.websites.href },
  { label: 'Shop',                  href: storeLink('nav'), external: true },
  { label: 'About',                 href: '/about' },
]

const SAY_HELLO: NavLink = { label: 'Say hello', href: '/#contact' }
// Pages with a contact form of their own, where Say hello stays on the page.
const SAY_HELLO_HERE: Record<string, string> = { '/studio': '#hello' }

const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' }

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // On the home page, the section in view: "/#watch" lights up while Videos is on screen.
  const [section, setSection] = useState<string | null>(null)
  useEffect(() => {
    if (pathname !== '/') return
    const targets = ['watch', 'contact'].map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(entry.target.id)
          else setSection(current => (current === entry.target.id ? null : current))
        }
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    targets.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  /** This page or a page under it (/apps/arcana is under Apps), or the home section in view. */
  const isCurrent = (href: string) => {
    if (href.startsWith('/#')) return pathname === '/' && section === href.slice(2)
    if (href.startsWith('http')) return false
    return pathname === href || pathname?.startsWith(`${href}/`)
  }

  const solid = scrolled || menuOpen
  const sayHello = { ...SAY_HELLO, href: SAY_HELLO_HERE[pathname] ?? SAY_HELLO.href }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        solid ? 'border-b border-mist/70 bg-cloud/85 shadow-card backdrop-blur-md' : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex max-w-[71rem] items-center justify-between px-5 py-3 sm:px-8 sm:py-4">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hash link, see NAV */}
        <a href="/#home" className="transition-opacity hover:opacity-80">
          <Wordmark size={40} eager className="text-[1.75rem]" />
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map(link => (
            <a
              key={link.href}
              href={link.href}
              {...(link.external ? NEW_TAB : {})}
              aria-current={isCurrent(link.href) ? (link.href.startsWith('/#') ? 'location' : 'page') : undefined}
              className={cn(
                'inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-[0.9375rem] font-semibold text-plum-900 decoration-[1.5px] underline-offset-[6px] transition-colors hover:underline',
                isCurrent(link.href) && 'underline',
              )}
            >
              {link.label}
              {link.external && (
                <>
                  <ArrowUpRight size={15} aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </>
              )}
            </a>
          ))}
          <a
            href={sayHello.href}
            aria-current={isCurrent(sayHello.href) ? 'location' : undefined}
            className="ml-1 rounded-full border-[1.5px] border-plum-900 bg-cloud/40 px-5 py-2 text-[0.9375rem] font-bold text-plum-900 transition-colors hover:bg-cloud"
          >
            {sayHello.label}
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-plum-900 bg-cloud/40 text-plum-900 transition-colors hover:bg-cloud lg:hidden"
          onClick={() => setMenuOpen(v => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="px-5 pb-5 pt-1 lg:hidden">
          <ul className="flex flex-col gap-1">
            {[...NAV, sayHello].map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(link.external ? NEW_TAB : {})}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isCurrent(link.href) ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-1.5 rounded-xl px-3 py-3 text-base font-semibold text-plum-900 transition-colors hover:bg-blush/50',
                    isCurrent(link.href) && 'bg-blush/40',
                  )}
                >
                  {link.label}
                  {link.external && (
                    <>
                      <ArrowUpRight size={17} aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
