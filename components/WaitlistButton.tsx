'use client'

import { useState } from 'react'
import Modal from '@/components/Modal'
import WaitlistForm from '@/components/WaitlistForm'

/** A button that opens an app's waitlist form (/api/waitlist) in a dialog. */
export default function WaitlistButton({
  appId,
  appName,
  className,
  meta = 'Free beta',
  title,
  children,
}: {
  appId: string
  appName: string
  className?: string
  /** The line under the dialog's title. */
  meta?: string
  title?: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} meta={meta} title={title ?? `Join the ${appName} waitlist`}>
        <WaitlistForm appId={appId} appName={appName} />
      </Modal>
    </>
  )
}
