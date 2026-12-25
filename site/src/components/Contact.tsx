import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'
import { reveal } from '../lib/motion'
import { container, h2, lead, pillSoft, pillSolid, section } from '../lib/ui'

type Status = 'idle' | 'sending' | 'success' | 'error'

const WALKTHROUGH_PREFILL =
  "I'd like a walkthrough of the workflow canvas — demo and architecture."

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const applyHash = () => {
      if (window.location.hash === '#walkthrough') {
        setMessage(WALKTHROUGH_PREFILL)
        document.querySelector<HTMLTextAreaElement>('textarea[name=message]')?.setCustomValidity('')
      }
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    // `required` accepts blanks made only of spaces
    const blank = [...form.querySelectorAll<HTMLInputElement>('[required]')].find((el) => !el.value.trim())
    if (blank) {
      blank.setCustomValidity('Please fill out this field.')
      blank.reportValidity()
      return
    }
    const data = new FormData(form)
    const body = new URLSearchParams()
    data.forEach((value, key) => {
      body.append(key, String(value))
    })

    setStatus('sending')
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!response.ok) throw new Error('Failed')
      setStatus('success')
      form.reset()
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = profile.links.email
    }
  }

  return (
    <section id="contact" className={`${section} relative scroll-mt-24 bg-surface-muted`}>
      <div id="walkthrough" className="h-0 scroll-mt-28" />

      <div className={`${container} !max-w-[760px]`}>
        <motion.div className="text-center" {...reveal}>
          <h2 className={h2}>Let’s build yours.</h2>
          <p className={lead}>
            {profile.availability}. {profile.responseTime}.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={profile.links.email} className={`${pillSolid} max-w-full !whitespace-normal break-all`}>
              {profile.email}
            </a>
            <button type="button" onClick={copyEmail} className={pillSoft}>
              <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </motion.div>

        <motion.form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={onSubmit}
          {...reveal}
          className="mt-10 rounded-[32px] bg-surface p-6 md:p-9"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden">
            <label>
              Don’t fill this out: <input name="bot-field" />
            </label>
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-1">
              <span className="mb-2 block text-sm font-medium text-text">Name</span>
              <input
                required
                name="name"
                onInput={(event) => event.currentTarget.setCustomValidity('')}
                type="text"
                autoComplete="name"
                className="w-full rounded-2xl border border-transparent bg-surface-muted px-4 py-3 text-text placeholder:text-text-muted transition-[border-color] duration-200 focus:border-text"
                placeholder="Your name"
              />
            </label>
            <label className="block sm:col-span-1">
              <span className="mb-2 block text-sm font-medium text-text">Email</span>
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                className="w-full rounded-2xl border border-transparent bg-surface-muted px-4 py-3 text-text placeholder:text-text-muted transition-[border-color] duration-200 focus:border-text"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-medium text-text">Project</span>
            <textarea
              required
              name="message"
              rows={5}
              value={message}
              onChange={(event) => {
                event.target.setCustomValidity('')
                setMessage(event.target.value)
              }}
              className="w-full resize-y rounded-2xl border border-transparent bg-surface-muted px-4 py-3 text-text placeholder:text-text-muted transition-[border-color] duration-200 focus:border-text"
              placeholder="What are we building?"
            />
          </label>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              className={`${pillSolid} w-full disabled:opacity-60 sm:w-auto`}
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </motion.button>

            <div role="status">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.p
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="text-sm text-accent-text"
                >
                  Thanks — I’ll get back to you soon.
                </motion.p>
              ) : null}
              {status === 'error' ? (
                <motion.p
                  key="error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="text-sm text-highlight-strong"
                >
                  Couldn’t send via form — email me at {profile.email}.
                </motion.p>
              ) : null}
            </AnimatePresence>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
