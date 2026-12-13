// ─── Offerings ─────────────────────────────────────────────────────────────
// The one set of names for what the studio offers. The navbar, the footer,
// the home page's doors and the About page all read these, so a visitor never
// has to translate between them.
export const offerings = {
  videos: { name: 'Videos', href: '/#watch' },
  apps: { name: 'Apps', href: '/apps' },
  tarot: { name: 'Tarot', href: '/tarot' },
  websites: { name: 'Websites', href: '/studio' },
} as const

// The four pillars, ordered as a journey: watch → go deeper → practice → rest.
// Each pillar gets exactly one call to action.
export const services = [
  {
    icon: '✦',
    step: 'Watch',
    title: 'Video essays',
    description:
      'Philosophy essays that start from anime, film, and games. When a character we love acts out a struggle we share, our guard drops and hard ideas get through.',
    cta: { label: 'Watch', href: 'https://www.youtube.com/@screenseiji' },
  },
  {
    icon: '🔮',
    step: 'Go deeper',
    title: 'Tarot readings',
    description:
      'I read tarot as a symbolic language for self-reflection, to help you see what you already know. Written, recorded, or live.',
    cta: { label: 'Book a reading', href: offerings.tarot.href },
  },
  {
    icon: '∞',
    step: 'Practice daily',
    title: 'Apps for seekers',
    description:
      'Indie apps and web tools built on philosophy, from the Norse world tree to Buddhist impermanence. Each one is named for the idea behind it.',
    cta: { label: 'Try the apps', href: offerings.apps.href },
  },
  {
    icon: '🎮',
    step: 'Rest',
    title: 'Mindful gaming',
    description:
      'Cozy gaming as rest, recovery, and spiritual practice, and a look at what games can teach about living.',
    cta: { label: 'Hang out', href: 'https://www.tiktok.com/@screenseiji' },
  },
]

// ─── Tarot readings ────────────────────────────────────────────────────────
// Async packages go through a native intake form (emailed to Isa via
// /api/reading), then the client is sent to the package's Stripe Payment Link.

export type IntakePackageId = 'written' | 'video'

export interface IntakePackage {
  id: IntakePackageId
  eyebrow: string
  title: string
  description: string
  /** Short facts shown under the description. */
  details: string[]
  cta: string
  price: string
  priceUnit: string
  /** Stripe Payment Link. While null, the confirmation says Isa will follow up by email. */
  paymentUrl: string | null
  /** Whether the intake form asks "Anything Isa should know?" */
  notesField: boolean
  /** How long after payment the reading is delivered. */
  turnaroundHours: number
}

export const intakePackages: Record<IntakePackageId, IntakePackage> = {
  written: {
    id: 'written',
    eyebrow: 'Async · Written',
    title: 'Written reading',
    description: 'Isa answers your question in writing within 48 hours.',
    details: ['A spread of 3–7 cards'],
    cta: 'Order a written reading',
    price: '$10',
    priceUnit: 'per spread',
    paymentUrl: 'https://buy.stripe.com/5kQ28q41I2ZK70GaxO8EM02',
    notesField: true,
    turnaroundHours: 48,
  },
  video: {
    id: 'video',
    eyebrow: 'Async · Recorded',
    title: 'Recorded video reading',
    description: 'A video reading recorded just for you, delivered within 48 hours.',
    details: ['About 5 minutes of video'],
    cta: 'Order a video reading',
    price: '$18',
    priceUnit: 'per spread',
    paymentUrl: 'https://buy.stripe.com/6oUeVc8hYasc0Ci49q8EM03',
    notesField: false,
    turnaroundHours: 48,
  },
}

// Live readings are requested natively on the site (/api/booking): the client
// picks a format, a length and an open slot; Isa confirms by replying.

export type LiveFormat = 'voice' | 'video' | 'vr'
export type LiveTierId = '15' | '30' | '45'

export interface LiveTier {
  id: LiveTierId
  label: string
  price: string
  /** How long the slot holds on the calendar. */
  blockMinutes: number
  /** Stripe Payment Link. While null, Isa sends payment details when she confirms. */
  paymentUrl: string | null
}

/** [start, end) in 24h "HH:MM", wall-clock time in `availability.timeZone`. */
export type TimeRange = [string, string]

export const liveReading = {
  eyebrow: 'Live · Together',
  title: 'Live reading',
  description: 'We meet in real time and read the cards together.',
  formats: [
    { id: 'voice' as LiveFormat, label: 'Voice call' },
    { id: 'video' as LiveFormat, label: 'Video call' },
    { id: 'vr' as LiveFormat, label: 'VR experience' },
  ],
  tiers: [
    { id: '15', label: '15 min', price: '$25', blockMinutes: 15, paymentUrl: 'https://buy.stripe.com/6oU9AS0Pw9o85WC9tK8EM04' },
    { id: '30', label: '30 min', price: '$35', blockMinutes: 30, paymentUrl: 'https://buy.stripe.com/14A00igOu8k41GmbBS8EM05' },
    { id: '45', label: '45+ min', price: '$50', blockMinutes: 60, paymentUrl: 'https://buy.stripe.com/fZu9AS2XE6bW1GmgWc8EM06' },
  ] as LiveTier[],
  availability: {
    // Taken from Isa's Mac (Eastern). Change here if readings run on another clock.
    timeZone: 'America/New_York',
    // Keyed by day of week, 0 = Sunday … 6 = Saturday. A slot must end by the range end.
    weekly: {
      0: [['13:00', '18:00']],
      1: [['13:00', '18:00']],
      2: [['13:00', '18:00']],
      3: [['13:00', '18:00']],
      4: [['12:00', '16:00']],
      5: [['12:00', '16:00']],
      6: [['13:00', '18:00']],
    } as Record<number, TimeRange[]>,
    slotStepMinutes: 30,
    minNoticeHours: 24,
    daysAhead: 21,
  },
}

/** The live tiers as one range, e.g. "$25–50". */
export function liveReadingRange() {
  const { tiers } = liveReading
  return `${tiers[0].price}–${tiers.at(-1)!.price.replace('$', '')}`
}

// ─── YouTube ────────────────────────────────────────────────────────────────
// The home page's Watch section shows the channel's newest upload, Shorts
// included, from its public feed or oEmbed (no API key), refreshed hourly. Set
// featuredVideo to pin a specific video instead.

export const youtube = {
  channelUrl: 'https://www.youtube.com/@screenseiji',
  channelId: 'UCrI8VGMKwjyVW2mbGNHA4xQ',
  /** Opens YouTube's subscribe prompt. */
  subscribeUrl: 'https://www.youtube.com/@screenseiji?sub_confirmation=1',
  podcastPlaylistUrl: 'https://www.youtube.com/playlist?list=PLZlIFoU5KENY',
  featuredVideo: null as { id: string; title: string } | null,
}

// ─── Reviews ────────────────────────────────────────────────────────────────
// Isa's film and series reviews live on their own site. The navbar, the home
// page's Watch section, the footer, /about and llms.txt all link to it.

export const reviewsSite = {
  url: 'https://reviews.screenseiji.com',
  host: 'reviews.screenseiji.com',
  /** One line on what's there, for llms.txt. */
  summary: 'Isa’s film and series reviews, each with a score, a spoiler-free verdict and a spoiler zone.',
}

// ─── Store ──────────────────────────────────────────────────────────────────
// Screen Sage Sanctuary, Isa's Shopify store, lives on its own subdomain. The
// navbar, the hero, the home page's Shop section (right under the hero), the
// footer and llms.txt all link to it. The featured pieces are live listings
// with photos in public/shop/: swap them when the collection changes.

export interface StoreItem {
  name: string
  /** A one-word mood for the card's corner. */
  tag: string
  href: string
  image: string
  alt: string
}

export const storeSite = {
  name: 'Screen Sage Sanctuary',
  url: 'https://store.screenseiji.com',
  host: 'store.screenseiji.com',
  shipping: 'Free US shipping on orders $12+',
  /** One line on what's there, for llms.txt. */
  summary: 'Isa’s store for tarot, cozy and cosmic merch, made to order. Free US shipping on orders $12+.',
  featured: [
    {
      name: 'Hermit Season Sweatshirt',
      tag: 'Tarot',
      href: 'https://store.screenseiji.com/products/hermit-season-crew-neck-sweatshirt',
      image: '/shop/hermit-season-sweatshirt.webp',
      alt: 'A smiling model in a light pink Hermit Season crewneck with a tarot card design',
    },
    {
      name: 'Cosmic Cocoa Club Mug',
      tag: 'Cosmic',
      href: 'https://store.screenseiji.com/products/cosmic-cocoa-club-enamel-mug',
      image: '/shop/cosmic-cocoa-mug.webp',
      alt: 'Hands holding a white enamel camp mug with a pink ringed planet on it',
    },
    {
      name: 'Rest Is Sacred Throw',
      tag: 'Cozy',
      href: 'https://store.screenseiji.com/products/rest-is-sacred-throw-blanket-dreamy-moon-and-clouds-soft-cozy-throw',
      image: '/shop/rest-is-sacred-blanket.webp',
      alt: 'A purple throw with a crescent moon and pink clouds, draped over a sofa',
    },
    {
      name: 'Hibernate Intentionally Candle',
      tag: 'Ritual',
      href: 'https://store.screenseiji.com/products/hibernate-intentionally-soy-candle',
      image: '/shop/hibernate-candle.webp',
      alt: 'A soy candle in a glass jar with a lilac Hibernate Intentionally label',
    },
  ] satisfies StoreItem[],
}

/**
 * A store link tagged for analytics, so Shopify can tell which spot on this
 * site sent the visit (the site's links open with rel="noreferrer", which
 * hides the referrer). `spot` names where the link sits: nav, hero, footer…
 * Keep storeSite.url itself untagged; it's also the store's public address.
 */
export function storeLink(spot: string, href: string = storeSite.url): string {
  const url = new URL(href)
  url.searchParams.set('utm_source', 'screenseiji')
  url.searchParams.set('utm_medium', 'referral')
  url.searchParams.set('utm_content', spot)
  return url.toString()
}

export interface AppLinks {
  appStoreUrl: string
  /** While true, the App Store badge renders as a non-link "Coming soon". */
  appStorePlaceholder: boolean
  /** Public TestFlight beta — the "try it" link while the App Store listing is pending. */
  testflightUrl?: string
  supportEmail: string
  discord: string
}

export const arcanaLinks: AppLinks = {
  // PLACEHOLDER — swap for the real App Store URL once the app is live,
  // then flip appStorePlaceholder to false.
  appStoreUrl: 'https://apps.apple.com/app/id0000000000',
  appStorePlaceholder: true,
  testflightUrl: 'https://testflight.apple.com/join/FZTcG7YT',
  supportEmail: 'screenseiji@proton.me',
  discord: 'https://discord.gg/2rFyT6nskc',
}

export const aniccaLinks: AppLinks = {
  appStoreUrl: 'https://apps.apple.com/us/app/anicca-chakra-tracker/id6832098125',
  appStorePlaceholder: false,
  supportEmail: 'screenseiji@proton.me',
  discord: 'https://discord.gg/2rFyT6nskc',
}

/** A web app: it opens at a URL, with no store listing. */
export interface WebAppLinks {
  appUrl: string
  supportEmail: string
  discord: string
}

export const cartalunaLinks: WebAppLinks = {
  appUrl: 'https://cartaluna-mr.vercel.app',
  supportEmail: 'screenseiji@proton.me',
  discord: 'https://discord.gg/2rFyT6nskc',
}

export const lumenwrightLinks: WebAppLinks = {
  appUrl: 'https://lumenwright-nu.vercel.app',
  supportEmail: 'screenseiji@proton.me',
  discord: 'https://discord.gg/2rFyT6nskc',
}

/** live: released (e.g. on the App Store) · beta: public beta · lab: nothing public yet. */
export type AppStatus = 'live' | 'beta' | 'lab'

export const appStatusLabel: Record<AppStatus, string> = {
  live: 'Out now',
  beta: 'In beta',
  lab: 'Coming later',
}

/** A labelled link, for apps with more than one public version. */
export interface LabeledLink {
  label: string
  href: string
}

export interface AppNode {
  id: string
  name: string
  concept: string
  /** One or two sentences on what it does — the /apps directory and llms.txt. */
  summary: string
  /** Where it runs, in plain words. */
  platform: string
  /** Omitted while there's nothing public to open yet. */
  href?: string
  /** Every public version, labelled, when there's more than one (href is the primary). */
  links?: LabeledLink[]
  status: AppStatus
  /** Specific status line, e.g. how to get into the beta. Defaults to appStatusLabel. */
  statusNote?: string
  /** Where anyone can get it right now: the store listing once live, else a public beta (e.g. TestFlight). */
  tryUrl?: string
  /** Takes waitlist signups (/api/waitlist): a "Join the waitlist" button on the home page and /apps. */
  waitlist?: boolean
}

export function appStatusText(app: AppNode) {
  return app.statusNote ?? appStatusLabel[app.status]
}

// Yggdrasil has two public versions: the MVP and v1, still in development.
const YGGDRASIL_MVP = 'https://yggdrasil-journal.lovable.app'
const YGGDRASIL_V1 = 'https://yggdrasil-dev-168739896450.us-central1.run.app'

// Array order is the order on /apps and llms.txt.
export const apps: AppNode[] = [
  {
    id: 'yggdrasil',
    name: 'Yggdrasil',
    concept: 'The Norse world tree · journaling',
    summary:
      'An AI-powered journal that shows you the shape of your own growth: an emotion timeline, a Living Tree where values and goals grow as branches, and hidden connections between entries.',
    platform: 'Web',
    href: YGGDRASIL_MVP,
    links: [
      { label: 'Try the early version', href: YGGDRASIL_MVP },
      { label: 'Preview the next version', href: YGGDRASIL_V1 },
    ],
    status: 'beta',
    statusNote: 'In beta: the early version is open now',
    waitlist: true,
  },
  {
    id: 'arcana',
    name: 'Arcana',
    concept: 'The mysteries · iOS tarot journal',
    summary:
      'A warm, quiet tarot journal for iPhone: log every pull and spread in seconds, with meaning hints for all 78 cards.',
    platform: 'iPhone',
    href: '/apps/arcana',
    status: 'beta',
    statusNote: 'In beta: try it on TestFlight',
    tryUrl: arcanaLinks.testflightUrl,
  },
  {
    id: 'cartaluna',
    name: 'Carta Luna',
    concept: 'Card of the moon · mixed-reality tarot',
    summary:
      'A mixed-reality tarot reading for Meta Quest 3, in the Quest Browser: the deck appears on your real table, you shuffle and draw with your hands, and friends can join in or watch from a phone or computer.',
    platform: 'Meta Quest 3',
    href: '/apps/cartaluna',
    status: 'beta',
    statusNote: 'In beta: open it in the Quest Browser',
    tryUrl: cartalunaLinks.appUrl,
  },
  {
    id: 'lumenwright',
    name: 'Lumenwright',
    concept: 'Maker of light · a hand-tracked game',
    summary:
      'A hand-tracked game for Meta Quest 3, in the Quest Browser: make hand signs to form constructs of hard light and hold off waves of Hollows, in your own room or a virtual arena.',
    platform: 'Meta Quest 3',
    href: '/apps/lumenwright',
    status: 'beta',
    statusNote: 'In beta: open it in the Quest Browser',
    tryUrl: lumenwrightLinks.appUrl,
  },
  {
    id: 'anicca',
    name: 'Anicca',
    concept: 'Buddhist impermanence · iOS mood & energy journal',
    summary:
      'A calm mood & energy journal for iPhone: name how you feel and see it across seven energy centers, from Root to Crown.',
    platform: 'iPhone',
    href: '/apps/anicca',
    status: 'live',
    statusNote: 'Out now on the App Store',
    tryUrl: aniccaLinks.appStoreUrl,
  },
  {
    id: 'kairos',
    name: 'Kairos',
    concept: 'Greek sacred time · iOS scheduling & timing',
    summary: 'A tool for scheduling and timing, named for the Greek idea of the right moment.',
    platform: 'iPhone',
    status: 'lab',
  },
  {
    id: 'sunya',
    name: 'Sunya',
    concept: 'Buddhist emptiness · cross-platform breathwork',
    summary: 'Cross-platform breathwork, named for the Buddhist idea of emptiness.',
    platform: 'Cross-platform',
    status: 'lab',
  },
]

export interface SocialLink {
  label: string
  /** Where space is tight, like the footer. Defaults to label. */
  shortLabel?: string
  handle: string
  href: string
  /** A profile that is this brand, as opposed to an invite or a page on this site. */
  profile?: boolean
}

export const socialLinks = {
  content: [
    { label: 'YouTube', handle: '@screenseiji', href: 'https://www.youtube.com/@screenseiji', profile: true },
    { label: 'TikTok', handle: '@screenseiji', href: 'https://www.tiktok.com/@screenseiji', profile: true },
    { label: 'Instagram', handle: '@screenseiji', href: 'https://instagram.com/screenseiji', profile: true },
    { label: 'Threads', handle: '@screenseiji', href: 'https://threads.net/@screenseiji', profile: true },
    { label: 'Discord', handle: 'Join Community', href: 'https://discord.gg/2rFyT6nskc' },
  ],
  listen: [
    { label: 'Spotify', handle: "Seeker's Soliloquy", href: 'https://open.spotify.com/show/2w5Gt1BLDsrcSjDyVIdbow', profile: true },
    { label: 'Apple Podcasts', handle: "Seeker's Soliloquy", href: 'https://podcasts.apple.com/us/podcast/seekers-soliloquy/id1818254857', profile: true },
  ],
  shop: [
    { label: 'Gumroad', handle: 'screenseiji', href: 'https://screenseiji.gumroad.com/', profile: true },
    { label: 'Ko-fi', handle: 'screenseiji', href: 'https://ko-fi.com/screenseiji', profile: true },
  ],
  tools: [
    { label: 'App Hub', handle: 'All seven apps', href: '/apps' },
  ],
} satisfies Record<string, SocialLink[]>

/**
 * The public profiles that are this brand — search engines read them as the
 * same entity (structured data sameAs, rel="me"). Invites like Discord aren't.
 */
export const profileLinks = Object.values(socialLinks)
  .flat()
  .filter((link: SocialLink) => link.profile)

// ─── Studio Services: websites and online presence ─────────────────────────
// Websites and a full online presence for local shops and small businesses,
// built by Isa — the /studio page. The prices and terms here are the ones Isa
// set; don't add to them. Leads come in through the contact form on /studio
// (/api/contact, with the shop and package), and the home page's project form
// (/api/project).

export type StudioPackageId = 'one-page' | 'presence' | 'upkeep'

export interface StudioPackage {
  id: StudioPackageId
  name: string
  /** As shown, e.g. "$200". */
  price: string
  /** After the price, e.g. "/ month". */
  per?: string
  includes: string[]
  /** The limit to read before choosing. */
  note?: string
  /** The card's button, which picks this package in the contact form. */
  cta: string
}

export interface StudioWork {
  name: string
  kind: string
  description: string
  href: string
  /** The address as typed in the card's browser bar. */
  host: string
  image: 'formless' | 'cebu'
}

export const studio = {
  email: 'screenseiji@proton.me',
  packages: [
    {
      id: 'one-page',
      name: 'One-Page Website',
      price: '$200',
      includes: ['Services', 'Hours', 'Booking or contact', 'Map', 'Photos'],
      cta: 'Start with this one',
    },
    {
      id: 'presence',
      name: 'Full Online Presence',
      price: '$350',
      includes: [
        'The one-page website',
        'Google Business Profile, claimed and filled in',
        'Instagram and social media basics, tidied',
      ],
      cta: 'Start with this one',
    },
    {
      id: 'upkeep',
      name: 'Monthly Upkeep',
      price: '$50',
      per: '/ month',
      includes: ['Small updates', 'New photos or promos', 'Listing checks'],
      note: 'Capped at about 1 hour of updates a month. Extra work costs extra.',
      cta: 'Add upkeep',
    },
  ] as StudioPackage[],
  // Bigger builds, beyond the packages — quoted separately first.
  services: [
    {
      title: 'Business website',
      description: 'A multi-page home for your services, your story, and how to reach you.',
      includes: ['Services, about & contact pages', 'SEO so customers find you', 'Easy to update later'],
    },
    {
      title: 'Custom features',
      description: 'Booking, payments, waitlists, or a full web app, built right into your site.',
      includes: ['Online booking calendars', 'Stripe checkout', 'Email capture & forms'],
    },
  ],
  included: ['Mobile-first design', 'SEO', 'Accessibility', 'Forms that email you', 'Analytics'],
  steps: [
    { title: 'Say hello', body: 'Tell me about your shop.' },
    {
      title: 'Deposit & materials',
      body: 'A 50% deposit before work starts. You provide the text, photos, and logo.',
    },
    {
      title: 'Launch',
      body: 'The balance is due on launch day. Logins are handed over once you’ve paid in full.',
    },
  ],
  work: [
    {
      name: 'The Formless Guide',
      kind: 'Brand site',
      description: 'A brand site I built. Not a paying client.',
      href: 'https://theformlessguide.vercel.app',
      host: 'theformlessguide.vercel.app',
      image: 'formless',
    },
    {
      name: 'CEBU Inc.',
      kind: 'Client site',
      description: 'My first Studio Services client. Live, with some placeholder copy still in spots.',
      href: 'https://cebu.screenseiji.com',
      host: 'cebu.screenseiji.com',
      image: 'cebu',
    },
  ] as StudioWork[],
  // The fine print, as receipt lines: label, then the term.
  finePrint: [
    ['Deposit', '50% before work starts'],
    ['Balance', 'Due on launch day'],
    ['Revisions', 'Two rounds included'],
    ['Domain & hosting', 'Yours to pay, unless we agree otherwise'],
    ['Anything not listed', 'Quoted separately, first'],
  ] as [label: string, term: string][],
  payment: 'Payment by Stripe invoice or payment link.',
  /** How soon Isa replies to a project inquiry. Shown once set. */
  replyTime: 'within 48 hours' as string | null,
}

/** The contact form's package choices on /studio. */
export const studioPackageChoices = [...studio.packages.map(p => p.name), 'Not sure yet'] as const

export const projectTypes = [
  'New website',
  'Redesign',
  'Landing page',
  'Booking / payments / custom feature',
  'Not sure yet',
] as const

/**
 * The home "Start a project" form's package choices, with the /studio prices.
 * Anything else is quoted separately first, as the fine print says.
 */
export const projectPackages = [
  ...studio.packages.map(p => `${p.name} (${p.price}${p.per ? ` ${p.per}` : ''})`),
  'Something else (quoted first)',
  'Not sure yet',
] as const

export const projectTimelines = ['ASAP', '1–3 months', '3+ months', 'Flexible'] as const

export type ProjectType = (typeof projectTypes)[number]
export type ProjectPackage = (typeof projectPackages)[number]
export type ProjectTimeline = (typeof projectTimelines)[number]

export const contactCategories = [
  'General question',
  'Tarot reading inquiry',
  'Collaboration',
  'Client/project inquiry',
] as const

export type ContactCategory = (typeof contactCategories)[number]

export const philosophyItems = [
  {
    symbol: '0',
    title: 'Nothingness',
    body: "The void is full of potential, like the silence before the first note of a song nobody has written yet. Buddhism calls it śūnyatā and quantum physics calls it the vacuum state, and I think they're describing the same thing.",
  },
  {
    symbol: '1',
    title: 'The Self',
    body: "You are a story the universe is telling, separate enough to have a point of view and connected enough to matter. Jungian psychology calls this individuation and Advaita Vedanta calls it the witness. The observer effect in quantum mechanics may have something to say here too.",
  },
  {
    symbol: '∞',
    title: 'Everything',
    body: "Infinity has less to do with size than with having no edges: you don't end where other things begin. The holographic principle, Indra's net, and the mycorrhizal network each describe that in their own way.",
  },
]
