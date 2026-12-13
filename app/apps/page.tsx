import SiteShell from '@/components/SiteShell'
import { CARD, PAGE_TITLE, PAGE_TITLE_SIZE, TAG } from '@/components/ui'
import AppMark from '@/components/brand/AppMark'
import { Sparkle } from '@/components/brand/SkyArt'
import JsonLd from '@/components/JsonLd'
import WaitlistButton from '@/components/WaitlistButton'
import { apps, appStatusText, type AppNode, type LabeledLink } from '@/lib/data'
import { practice } from '@/lib/home-content'
import { pageMetadata } from '@/lib/seo'
import { appList, pageGraph } from '@/lib/structured-data'
import { cn } from '@/lib/utils'

export const metadata = pageMetadata('apps')

const LIST = appList()

// Mark tints: the home page's for the apps it features, then these.
const TINTS: Record<string, string> = {
  yggdrasil: 'bg-glow',
  kairos: 'bg-mist',
  sunya: 'bg-blush',
  ...Object.fromEntries(practice.cards.map(card => [card.id, card.tint])),
}

const COUNT_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']
const COUNT = COUNT_WORDS[apps.length] ?? String(apps.length)

const LINK =
  'inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-plum-900 decoration-[1.5px] underline-offset-4 hover:underline sm:text-[0.9375rem]'

/** Every way into an app: its versions, its page, and any public beta. */
function appLinks(app: AppNode): LabeledLink[] {
  if (app.links) return app.links
  const links: LabeledLink[] = []
  if (app.href) {
    links.push({ label: app.href.startsWith('/') ? `About ${app.name}` : `Open ${app.name}`, href: app.href })
  }
  if (app.tryUrl && app.tryUrl !== app.href) {
    links.push({ label: `${app.status === 'live' ? 'Get' : 'Try'} ${app.name}`, href: app.tryUrl })
  }
  return links
}

const OPEN_NOW = apps.filter(app => app.status === 'beta')
const COMING_LATER = apps.filter(app => app.status === 'lab')

const GROUP_TITLE = 'font-display text-[2rem] font-medium leading-tight text-plum-900 sm:text-[2.5rem]'

function AppCard({ app }: { app: AppNode }) {
  const links = appLinks(app)
  const notify = app.status === 'lab'
  return (
    <li id={app.id} className={cn(CARD, 'flex scroll-mt-28 flex-col p-6 sm:p-7')}>
      <div className="flex items-start justify-between gap-3">
        <AppMark id={app.id} tint={TINTS[app.id] ?? 'bg-blush'} className="h-12 w-12" />
        <span className="mt-1.5 rounded-full bg-blush/70 px-2.5 py-1 text-xs font-bold text-plum-900">{app.platform}</span>
      </div>
      <h3 className="mt-4 font-display text-[1.75rem] font-medium leading-tight text-plum-900 sm:text-[1.875rem]">{app.name}</h3>
      <p className="mt-1 text-sm font-semibold text-plum-500">{app.concept}</p>
      <p className="mt-3 flex-1 text-[0.9375rem] leading-7 text-plum-700">{app.summary}</p>
      <div className="mt-5 border-t border-mist pt-4">
        <p className={TAG}>{appStatusText(app)}</p>
        <div className="mt-1 flex flex-wrap gap-x-5">
          {links.map(link => {
            const external = !link.href.startsWith('/')
            return (
              <a
                key={link.href}
                href={link.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className={LINK}
              >
                {link.label} <span aria-hidden>{external ? '↗' : '→'}</span>
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            )
          })}
          {(app.waitlist || notify) && (
            <WaitlistButton
              appId={app.id}
              appName={app.name}
              className={LINK}
              {...(notify && { meta: 'Coming later', title: `Hear when ${app.name} opens` })}
            >
              {notify ? 'Tell me when it opens' : 'Join the waitlist'} <span aria-hidden>→</span>
            </WaitlistButton>
          )}
        </div>
      </div>
    </li>
  )
}

// The app hub: every app as a plain, crawlable card, the ones you can open
// first (the home page shows the same four as cards too).
export default function AppsPage() {
  return (
    <SiteShell>
      <JsonLd data={pageGraph('apps', [LIST], 'CollectionPage', { mainEntity: { '@id': LIST['@id'] } })} />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
        <header className="relative max-w-3xl">
          <Sparkle className="-top-6 right-0 h-5 w-5 text-orchid sm:-right-10 sm:h-6 sm:w-6" twinkle />
          <h1 className={PAGE_TITLE} style={PAGE_TITLE_SIZE}>Screen Sage apps</h1>
          <p className="mt-6 text-base leading-8 text-plum-700 sm:text-lg">
            {COUNT} apps for seekers, from tarot and journaling to breathwork, built by Screen Sage
            Studios. Each one is named for the idea behind it.
          </p>
        </header>

        <section aria-labelledby="try-now" className="mt-16">
          <h2 id="try-now" className={GROUP_TITLE}>Try now</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {OPEN_NOW.map(app => <AppCard key={app.id} app={app} />)}
          </ul>
        </section>

        <section aria-labelledby="coming-later" className="mt-16">
          <h2 id="coming-later" className={GROUP_TITLE}>Coming later</h2>
          <p className="mt-2 max-w-[60ch] text-[0.9375rem] leading-7 text-plum-700">
            Still being built. Leave your email on any of them and you’ll hear when it opens.
          </p>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {COMING_LATER.map(app => <AppCard key={app.id} app={app} />)}
          </ul>
        </section>
      </main>
    </SiteShell>
  )
}
