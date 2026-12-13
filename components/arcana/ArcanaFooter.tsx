import Link from 'next/link'
import { arcanaLinks } from '@/lib/data'

export default function ArcanaFooter() {
  return (
    <footer className="border-t border-arcana-stroke/40 py-10 text-center">
      <p className="font-arcana-display text-lg text-arcana-text/90">
        <span aria-hidden className="text-arcana-star">✦</span> Arcana
        <span className="text-arcana-faint">, an app by Screen Sage Studios</span>
      </p>
      <nav className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.8125rem] font-semibold text-arcana-muted">
        <Link href="/apps/arcana" className="transition-colors hover:text-arcana-text">Arcana</Link>
        <Link href="/apps/arcana/support" className="transition-colors hover:text-arcana-text">Support</Link>
        <Link href="/apps/arcana/privacy" className="transition-colors hover:text-arcana-text">Privacy</Link>
        <a href={`mailto:${arcanaLinks.supportEmail}`} className="transition-colors hover:text-arcana-text">
          {arcanaLinks.supportEmail}
        </a>
        <a href={arcanaLinks.discord} target="_blank" rel="noreferrer" className="transition-colors hover:text-arcana-text">
          Discord
        </a>
        <Link href="/" className="transition-colors hover:text-arcana-purple-soft">Screen Sage</Link>
      </nav>
      <p className="mt-4 text-[0.8125rem] text-arcana-faint">
        More from Screen Sage Studios:{' '}
        <Link href="/apps/anicca" className="font-semibold text-arcana-muted transition-colors hover:text-arcana-text">
          Anicca
        </Link>
        {' · '}
        <Link href="/apps/cartaluna" className="font-semibold text-arcana-muted transition-colors hover:text-arcana-text">
          Carta Luna
        </Link>
        {' · '}
        <Link href="/apps/lumenwright" className="font-semibold text-arcana-muted transition-colors hover:text-arcana-text">
          Lumenwright
        </Link>
        {' · '}
        <Link href="/apps" className="font-semibold text-arcana-muted transition-colors hover:text-arcana-text">
          All apps
        </Link>
      </p>
      <p className="mt-5 text-xs text-arcana-faint">
        © {new Date().getFullYear()} Screen Sage Studios · Rider–Waite–Smith imagery is in the public domain.
      </p>
    </footer>
  )
}
