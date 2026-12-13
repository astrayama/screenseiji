'use client'

import { FormEvent, useId, useState } from 'react'
import { ArrowUpRight, Send } from 'lucide-react'
import type { IntakePackage } from '@/lib/data'
import { withPrefilledEmail } from '@/lib/form-emails'
import { newReference } from '@/lib/payment'
import { postForm } from '@/lib/postForm'
import { FIELD, FIELD_HINT, FORM_ERROR, LABEL, PRIMARY_BUTTON } from '@/components/formStyles'
import Honeypot from '@/components/Honeypot'
import { useFormDraft } from '@/hooks/useFormDraft'
import { cn } from '@/lib/utils'

export default function IntakeForm({ pkg }: { pkg: IntakePackage }) {
  const id = useId()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  // Kept as a draft so closing the dialog by accident doesn't lose the question.
  const [form, setForm, clearDraft] = useFormDraft(`tarot-${pkg.id}`, { name: '', email: '', question: '', notes: '' })
  const [website, setWebsite] = useState('') // anti-spam field, never saved in the draft
  // Ties the Stripe payment to this question (see lib/payment.ts).
  const [reference] = useState(() => newReference('reading'))

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(v => ({ ...v, [k]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setError(null)
    const failure = await postForm('/api/reading', { package: pkg.id, reference, ...form, website })
    setError(failure)
    setStatus(failure ? 'idle' : 'sent')
    if (!failure) clearDraft()
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-4 text-center">
        <span aria-hidden className="text-3xl text-orchid">✦</span>
        <p className="font-display text-[2rem] font-medium leading-tight text-plum-900">Question received.</p>
        {pkg.paymentUrl ? (
          <>
            <p className="text-[0.9375rem] leading-6 text-plum-700">
              One step left: pay {pkg.price} with Stripe to confirm your reading. Your email is already filled in at checkout.
            </p>
            <a
              href={withPrefilledEmail(pkg.paymentUrl, form.email, reference)}
              className={cn(PRIMARY_BUTTON, 'mt-2')}
            >
              Continue to payment
              <ArrowUpRight size={15} aria-hidden />
            </a>
            <p className="text-[0.8125rem] leading-5 text-plum-700">
              Nothing is charged until you pay, and the reading starts once you do.
            </p>
          </>
        ) : (
          <p className="text-[0.9375rem] leading-6 text-plum-700">
            I’ll email you at <span className="font-bold text-plum-900">{form.email}</span> with payment details.
          </p>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-name`} className={LABEL}>Name</label>
          <input id={`${id}-name`} required autoComplete="name" value={form.name} onChange={set('name')} className={FIELD} placeholder="Your name" />
          <p id={`${id}-name-hint`} className={FIELD_HINT}>Add your name.</p>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-email`} className={LABEL}>Email</label>
          <input id={`${id}-email`} required type="email" autoComplete="email" value={form.email} onChange={set('email')} className={FIELD} placeholder="you@example.com" />
          <p id={`${id}-email-hint`} className={FIELD_HINT}>Enter an email like you@example.com.</p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-question`} className={LABEL}>Your question</label>
        <textarea
          id={`${id}-question`}
          required
          rows={4}
          value={form.question}
          onChange={set('question')}
          className={`${FIELD} resize-none`}
          placeholder="What would you like the cards to reflect on?"
        />
        <p id={`${id}-question-hint`} className={FIELD_HINT}>Write your question here.</p>
      </div>
      {pkg.notesField && (
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-notes`} className={LABEL}>
            Anything I should know <span className="font-normal text-plum-500">(optional)</span>
          </label>
          <textarea
            id={`${id}-notes`}
            rows={3}
            value={form.notes}
            onChange={set('notes')}
            className={`${FIELD} resize-none`}
            placeholder="Context, background, how you're feeling about it…"
          />
        </div>
      )}
      {error && (
        <p role="alert" className={FORM_ERROR}>{error}</p>
      )}
      <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8125rem] leading-5 text-plum-700">
          {pkg.paymentUrl ? 'Next: secure payment via Stripe.' : 'I’ll follow up by email with payment details.'}
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className={PRIMARY_BUTTON}
        >
          {status === 'sending' ? 'Sending…' : 'Send request'}
          <Send size={14} aria-hidden />
        </button>
      </div>
      {/* Kept last so the dialog's initial focus lands on Name. */}
      <Honeypot value={website} onChange={setWebsite} />
    </form>
  )
}
