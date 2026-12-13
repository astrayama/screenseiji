'use client'

import { FormEvent, useId, useState } from 'react'
import { FIELD, FORM_ERROR, LABEL } from '@/components/formStyles'
import Honeypot from '@/components/Honeypot'
import { BUTTON_PRIMARY } from '@/components/ui'
import { journey } from '@/lib/home-content'
import { postForm } from '@/lib/postForm'
import { track } from '@/lib/track'
import { cn } from '@/lib/utils'

/** The mailing list (/api/newsletter → Isa's Resend Contacts list). */
export default function JoinJourney() {
  const id = useId()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  // `website` is the hidden anti-spam field (see components/Honeypot).
  const [form, setForm] = useState({ email: '', website: '' })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setError(null)
    const failure = await postForm('/api/newsletter', form)
    setError(failure)
    setStatus(failure ? 'idle' : 'sent')
    if (!failure) track('newsletter_join')
  }

  return (
    <div>
      <h2 id="journey-title" className="font-display text-[2.25rem] font-medium leading-tight text-plum-900 sm:text-[3rem]">
        {journey.title}
      </h2>
      <p className="mt-2 max-w-md text-base leading-7 text-plum-700 sm:text-[1.0625rem]">{journey.lead}</p>

      {status === 'sent' ? (
        <p role="status" className="mt-6 font-display text-2xl italic text-plum-900">
          You’re on the list. Talk soon.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="relative mt-6 max-w-[28rem]">
          <label htmlFor={`${id}-email`} className={LABEL}>{journey.label}</label>
          <div className="mt-2 flex gap-2.5">
            <input
              id={`${id}-email`}
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={e => setForm(v => ({ ...v, email: e.target.value }))}
              placeholder="you@example.com"
              className={cn(FIELD, 'min-w-0 flex-1 rounded-full border-lilac px-5')}
            />
            <button type="submit" disabled={status === 'sending'} className={cn(BUTTON_PRIMARY, 'shrink-0 px-7')}>
              {status === 'sending' ? 'Joining…' : journey.cta}
            </button>
          </div>
          {error ? (
            <p role="alert" className={cn(FORM_ERROR, 'mt-2')}>{error}</p>
          ) : (
            <p className="mt-2 text-[0.8125rem] text-plum-700">{journey.note}</p>
          )}
          <Honeypot value={form.website} onChange={website => setForm(v => ({ ...v, website }))} />
        </form>
      )}
    </div>
  )
}
