import { studio } from '@/lib/data'

/** Where to write when a form can't be sent. */
const FALLBACK = `or email me at ${studio.email}`

/** POSTs JSON to one of our API routes. Resolves to an error message, or null on success. */
export async function postForm(url: string, body: unknown): Promise<string | null> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.ok) return null
    const data = await res.json().catch(() => ({}))
    // The API's own messages name the field to fix; anything else is on my end.
    return data.error ?? `Your message didn’t go through on my end. Your writing is still here: try again, ${FALLBACK}.`
  } catch {
    return `Couldn’t reach the server. Check your connection and try again, ${FALLBACK}.`
  }
}
