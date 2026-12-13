'use client'

import { FormEvent, useEffect, useId, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Collapsible from '@/components/Collapsible'
import { FIELD, FIELD_HINT, FORM_ERROR, LABEL } from '@/components/formStyles'
import Honeypot from '@/components/Honeypot'
import { BUTTON_OUTLINE, BUTTON_PRIMARY, TEXT_LINK } from '@/components/ui'
import { contactCategories, type ContactCategory } from '@/lib/data'
import { contact } from '@/lib/home-content'
import { postForm } from '@/lib/postForm'
import { cn } from '@/lib/utils'

/**
 * "Or say hello": a contact form folded behind one button, so the page ends
 * on a single form. Links to /#contact (the navbar's "Say hello") open it.
 */
export default function Contact() {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  // `website` is the hidden anti-spam field (see components/Honeypot).
  const [form, setForm] = useState({
    name: '',
    email: '',
    category: contactCategories[0] as ContactCategory,
    message: '',
    website: '',
  })

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#contact') setOpen(true)
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(v => ({ ...v, [k]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setError(null)
    const failure = await postForm('/api/contact', form)
    setError(failure)
    setStatus(failure ? 'idle' : 'sent')
  }

  const redirect = contact.redirects[form.category]

  return (
    <div>
      <h2 id="contact-title" className="font-display text-[2rem] font-medium leading-tight text-plum-900 sm:text-[2.5rem]">
        {contact.title}
      </h2>
      <p className="mt-2 max-w-md text-base leading-7 text-plum-700 sm:text-[1.0625rem]">{contact.lead}</p>

      {status === 'sent' ? (
        <div role="status" className="mt-6">
          <p className="font-display text-2xl italic text-plum-900">Message received.</p>
          <p className="mt-1 text-[0.9375rem] text-plum-700">I&apos;ll be in touch soon.</p>
        </div>
      ) : (
        <>
          {!open && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls={`${id}-panel`}
              className={cn(BUTTON_OUTLINE, 'mt-6')}
            >
              {contact.open}
            </button>
          )}
          <Collapsible id={`${id}-panel`} open={open}>
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4 pb-1">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-name`} className={LABEL}>Name</label>
                  <input id={`${id}-name`} required autoComplete="name" value={form.name} onChange={set('name')} className={FIELD} />
                  <p id={`${id}-name-hint`} className={FIELD_HINT}>Add your name.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-email`} className={LABEL}>Email</label>
                  <input id={`${id}-email`} required type="email" autoComplete="email" value={form.email} onChange={set('email')} className={FIELD} />
                  <p id={`${id}-email-hint`} className={FIELD_HINT}>Enter an email like you@example.com.</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor={`${id}-topic`} className={LABEL}>Topic</label>
                <div className="relative">
                  <select id={`${id}-topic`} value={form.category} onChange={set('category')} className={cn(FIELD, 'appearance-none pr-10')}>
                    {contactCategories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-plum-700" />
                </div>
                {redirect && (
                  <p className="text-sm leading-6 text-plum-700" aria-live="polite">
                    {redirect.text}{' '}
                    <a href={redirect.href} className={cn(TEXT_LINK, 'inline-flex items-center gap-1')}>
                      {redirect.cta}
                      <ArrowRight size={14} aria-hidden />
                    </a>
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor={`${id}-message`} className={LABEL}>Message</label>
                <textarea id={`${id}-message`} required rows={4} value={form.message} onChange={set('message')} className={cn(FIELD, 'resize-y')} />
                <p id={`${id}-message-hint`} className={FIELD_HINT}>Write a few words here.</p>
              </div>
              {error && <p role="alert" className={FORM_ERROR}>{error}</p>}
              <button type="submit" disabled={status === 'sending'} className={cn(BUTTON_PRIMARY, 'w-full py-3.5 sm:w-fit')}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {/* Kept last so tabbing never reaches it first. */}
              <Honeypot value={form.website} onChange={website => setForm(v => ({ ...v, website }))} />
            </form>
          </Collapsible>
        </>
      )}
    </div>
  )
}
