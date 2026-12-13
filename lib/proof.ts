// Proof beside the prices: what clients have said, and a sample of a reading.
// Every list starts empty, and nothing renders until it has real words in it.
// Add only quotes you have permission to share, in the person's own words.

export interface Testimonial {
  quote: string
  /** How they want to be credited: a first name, initials, a business. */
  name: string
  /** What they had: "Written reading", "Business website"… */
  context?: string
}

/** Shown beside the tarot prices on the home page and on /tarot. */
export const tarotTestimonials: Testimonial[] = []

/** Shown beside "Start a project" on the home page and on /studio. */
export const studioTestimonials: Testimonial[] = []

/**
 * A short excerpt from a real written reading (shared with permission, or one
 * you wrote for yourself), shown on /tarot. Null hides it.
 */
export const sampleReading: { question: string; cards: string[]; excerpt: string } | null = null
