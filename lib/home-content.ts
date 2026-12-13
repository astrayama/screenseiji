// Copy for the home page. Each section is a short teaser that hands off to its
// own page (/tarot, /apps, /studio, /about, /side-quests). Where the phone
// layout uses shorter copy, `short` holds it.

import { apps, intakePackages, liveReadingRange, offerings, studio, type IntakePackageId } from '@/lib/data'

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const word = (n: number) => NUMBER_WORDS[n] ?? String(n)
const capitalized = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Out now or in beta: anything someone can use today. */
const openNow = apps.filter(a => a.status !== 'lab')
const comingLater = apps.filter(a => a.status === 'lab')

export const hero = {
  title: 'Screen Sage',
  tagline: 'You belong here, fellow seeker.',
  lead: 'Anime essays, tarot readings and apps for seekers, where spirituality, science and story collide.',
  /** Desktop only. */
  leadMore: 'Start wherever you like.',
  /** A second way in, for people here about a website for their business. */
  business: {
    prompt: 'Here about a website for your business?',
    cta: 'Websites for small businesses',
    ctaShort: 'See websites',
  },
}

/** The four doors in the hero, each one tap from its section. Titles match the navbar. */
export const doors = [
  {
    id: 'watch',
    title: offerings.videos.name,
    tag: 'Free',
    description: 'Video essays on anime, film and games, plus written reviews.',
    short: 'Anime and film essays.',
  },
  {
    id: 'practice',
    title: offerings.apps.name,
    tag: 'Free to try',
    tagShort: 'Try free',
    description: 'Apps for journaling, tarot and daily reflection.',
    short: 'Journaling and tarot apps.',
  },
  {
    id: 'reflect',
    title: offerings.tarot.name,
    tag: `From ${intakePackages.written.price}`,
    description: 'Readings for your question, written, recorded or live.',
    short: 'Readings, written or live.',
  },
  {
    id: 'build',
    title: offerings.websites.name,
    tag: `From ${studio.packages[0].price}`,
    description: 'Sites for small businesses that take bookings and payments.',
    short: 'Sites that take bookings.',
  },
] as const

/** Right under the hero: the store, Screen Sage Sanctuary (storeSite in lib/data). */
export const shop = {
  eyebrow: 'Shop',
  title: 'Take a little sanctuary home.',
  lead: 'Tarot, cozy and cosmic pieces for slow mornings and quiet nights in. Every one is made to order, just for you.',
  short: 'Tarot, cozy and cosmic pieces, made to order just for you.',
  cta: 'Shop the store',
  /** The hero's line to the store, above the fold. */
  heroLink: 'The shop is open',
  heroLinkMore: 'tarot, cozy and cosmic merch',
}

export const watch = {
  title: 'Video essays on anime, film and games',
  lead: 'Long-form essays that read anime, film and games for what they say about philosophy, psychology and inner work.',
  short: 'Essays that read anime, film and games for what they say about inner work.',
  allVideos: 'All videos on YouTube',
  /** After "Latest video" or "Latest Short". */
  meta: 'YouTube @screenseiji · plays right here, no new tab',
  metaShort: 'plays right here',
  /** When the newest upload can't be looked up, the uploads playlist plays instead. */
  playlist: { label: 'Newest uploads', title: 'The newest videos and Shorts' },
  subscribe: 'Subscribe on YouTube',
  /** One quiet list under the video: everything else the channel makes. */
  more: {
    title: 'Also from the channel',
    reviews: { name: 'Film and series reviews', detail: 'A score and a spoiler-free verdict for every review.', cta: 'Read the reviews' },
    podcast: { name: "Seeker's Soliloquy", detail: 'A podcast on Jungian psychology and pop culture.' },
    tiktok: { name: 'Short takes and mindful gaming', detail: 'On TikTok, where the anime edits live.' },
  },
}

export interface PracticeCard {
  /** An id from `apps` in lib/data.ts. */
  id: string
  /** Background of the app's mark. */
  tint: string
  platform: string
  platformShort?: string
  blurb: string
  short: string
  cta: string
  ctaShort?: string
  /** Where the card's link goes, when not the app's own page or waitlist. */
  ctaHref?: string
}

export const practice = {
  title: 'Apps for seekers',
  lead: `${capitalized(word(openNow.length))} you can try today. ${capitalized(word(comingLater.length))} more are coming later.`,
  seeAll: `See all ${word(apps.length)} apps`,
  cards: [
    {
      id: 'anicca',
      tint: 'bg-lilac',
      platform: 'iPhone',
      blurb: 'A calm mood and energy journal. Name a feeling, see it across seven energy centers.',
      short: 'Name a feeling, see it across seven energy centers.',
      cta: 'About Anicca',
      ctaShort: 'About',
    },
    {
      id: 'arcana',
      tint: 'bg-blush',
      platform: 'iPhone',
      blurb: 'A quiet tarot journal. Log every pull in seconds, with hints for all 78 cards.',
      short: 'A quiet tarot journal with hints for all 78 cards.',
      cta: 'About Arcana',
      ctaShort: 'About',
    },
    {
      id: 'cartaluna',
      tint: 'bg-mist',
      platform: 'Meta Quest 3',
      platformShort: 'Quest 3',
      blurb: 'A mixed-reality tarot table. Shuffle with your hands, read under a night sky.',
      short: 'A mixed-reality tarot table you shuffle by hand.',
      cta: 'About Carta Luna',
      ctaShort: 'About',
    },
    {
      id: 'lumenwright',
      tint: 'bg-heart',
      platform: 'Meta Quest 3',
      platformShort: 'Quest 3',
      blurb: 'A hand-tracked experiment: can willpower be a game mechanic?',
      short: 'Can willpower be a game mechanic?',
      cta: 'About Lumenwright',
      ctaShort: 'About',
    },
  ] satisfies PracticeCard[],
}

export const reflect = {
  title: 'Tarot as a mirror, not a forecast.',
  lead: 'Bring a question. I read the cards as a reflection of where you are, so you can choose where to go next.',
  short: 'Bring a question. I read the cards as a reflection of where you are.',
  /** Under the three cards. */
  pick: 'Pick a card to start that reading.',
  how: 'How it works',
  prices: [
    {
      id: 'written' as IntakePackageId | 'live',
      label: 'Written',
      price: intakePackages.written.price,
      detail: '3 to 7 cards, back within 48 hours',
      short: '3–7 cards, in 48 hours',
    },
    {
      id: 'video' as IntakePackageId | 'live',
      label: 'Video',
      price: intakePackages.video.price,
      detail: 'About 5 minutes, within 48 hours',
      short: '5 minutes, in 48 hours',
    },
    {
      id: 'live' as IntakePackageId | 'live',
      label: 'Live',
      price: liveReadingRange(),
      detail: '15 to 45+ minutes, by voice, video or VR',
      short: 'Voice, video or VR',
    },
  ],
}

export const build = {
  title: 'Websites for small businesses and creators.',
  lead: 'Landing pages, business sites and custom features like booking and payments, built phone-first, fast and accessible, with forms that email you.',
  short: 'Landing pages, business sites and custom features like booking and payments.',
  cta: 'Start a project',
  more: 'Services and process',
  moreShort: 'Services',
  note: [
    'A two-minute form, no commitment.',
    `Websites start at ${studio.packages[0].price}.`,
    studio.replyTime && `I reply ${studio.replyTime}.`,
  ].filter(Boolean).join(' '),
  /** A line under the work: the strongest proof is the site they're on. */
  thisSite: 'This site is my work too: the booking calendar and Stripe checkout on the tarot page are the kind of features I build for clients.',
  work: [
    {
      name: 'The Formless Guide',
      kind: 'Client site',
      description: 'A website for a mindfulness and personal-growth practice.',
      short: 'A site for a mindfulness and personal-growth practice.',
      href: 'https://theformlessguide.vercel.app/',
      image: 'formless' as const,
    },
    {
      name: 'Arcana',
      kind: 'My own product',
      description: 'App Store marketing, support and privacy pages for my iOS app.',
      short: 'App Store, support and privacy pages for my iOS app.',
      href: '/apps/arcana',
      image: 'arcana' as const,
    },
  ],
}

export const meetIsa = {
  title: "Hi, I'm Isa.",
  lead: 'I run Screen Sage Studios on my own. I turn philosophy, psychology and pop-culture stories into videos, readings, apps and games, drawing on Buddhism, Jung and a little quantum physics.',
  short: 'I run Screen Sage Studios on my own, turning philosophy, psychology and pop-culture stories into videos, readings, apps and games.',
  nowBuilding: 'Now building · Side Quests',
  nowBuildingShort: 'Now building',
  more: 'More about me',
  support: 'Support me on Ko-fi',
  supportShort: 'Support me',
}

export const journey = {
  title: 'Join the journey',
  lead: 'New videos, app drops and occasional dispatches.',
  label: 'Email address',
  cta: 'Join',
  note: 'Unsubscribe anytime.',
}

export const contact = {
  title: 'Or say hello.',
  lead: 'Questions, collaborations, or anything else on your mind.',
  open: 'Write to me',
  /** Shown when a topic has its own, faster form elsewhere. */
  redirects: {
    'Tarot reading inquiry': { text: 'Ready to book? Each reading has its own short form.', cta: 'Choose a reading', href: '/tarot#tarot' },
    'Client/project inquiry': { text: 'The project form asks the questions I need to quote.', cta: 'Start a project', href: '/studio#hello' },
  } as Record<string, { text: string; cta: string; href: string }>,
}
