// A reference ties a Stripe payment to the request that came before it: the
// browser sends it with the form, and the payment link carries it as
// client_reference_id (withPrefilledEmail in lib/form-emails.ts), so it shows
// on the payment in Stripe next to the same reference in Isa's email.

/** A short, Stripe-safe reference like "reading-lx3k9a-7f2q". */
export function newReference(kind: string) {
  const time = Date.now().toString(36)
  const random = Math.random().toString(36).slice(2, 6)
  return `${kind}-${time}-${random}`
}

/** Letters, digits, dashes and underscores only (what Stripe accepts), up to 64 characters. */
export function isReference(value: string) {
  return /^[A-Za-z0-9_-]{1,64}$/.test(value)
}
