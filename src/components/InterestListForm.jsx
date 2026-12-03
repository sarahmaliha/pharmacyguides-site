import { useState } from 'react'

const INTEREST_EMAIL = 'pharmacyguidesllc@gmail.com'
const INTEREST_ENDPOINT = `https://formsubmit.co/ajax/${INTEREST_EMAIL}`

/**
 * Lightweight interest / waitlist capture via FormSubmit
 * (same pattern as GeneralQuestionsForm until a dedicated ESP is wired).
 */
export default function InterestListForm({
  idPrefix = 'interest',
  subject = 'MSL Coaching interest list',
  submitLabel = 'Join the interest list',
  successMessage = 'You’re on the list. I’ll reach out when the next cohort opens.',
  dark = false,
}) {
  const [form, setForm] = useState({ name: '', email: '', note: '' })
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    const { name, email, note } = form
    if (!name.trim() || !email.trim()) return

    setStatus('submitting')
    try {
      const response = await fetch(INTEREST_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          note: note.trim() || '(no note)',
          _subject: `${subject}: ${name}`,
          _template: 'table',
          _replyto: email,
        }),
      })

      if (!response.ok) throw new Error('Request failed')

      setStatus('success')
      setForm({ name: '', email: '', note: '' })
    } catch {
      setStatus('error')
    }
  }

  const labelClass = dark
    ? 'block text-sm font-medium text-ivory/80 mb-1.5'
    : 'block text-sm font-medium text-midnight-700 mb-1.5'
  const inputClass = dark
    ? 'w-full px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 text-ivory placeholder-ivory/35 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent'
    : 'w-full px-4 py-2.5 rounded-xl border border-midnight-200 bg-white text-midnight-800 placeholder-midnight-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent'
  const formClass = dark
    ? 'rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 space-y-5 backdrop-blur-sm'
    : 'rounded-2xl border border-midnight-200 bg-white shadow-sm p-6 sm:p-8 space-y-5'

  return (
    <form onSubmit={handleSubmit} className={formClass}>
      <div>
        <label htmlFor={`${idPrefix}-name`} className={labelClass}>
          Name
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="Your name"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-email`} className={labelClass}>
          Email
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="your@email.com"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-note`} className={labelClass}>
          Anything I should know? <span className={dark ? 'text-ivory/45' : 'text-midnight-400'}>(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-note`}
          rows={3}
          value={form.note}
          onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
          placeholder="Current role, timeline, what you’re hoping for…"
          className={`${inputClass} resize-y min-h-[88px]`}
        />
      </div>
      {status === 'success' && (
        <p className={`text-sm font-medium ${dark ? 'text-teal-300' : 'text-teal-600'}`}>
          {successMessage}
        </p>
      )}
      {status === 'error' && (
        <p className={`text-sm font-medium ${dark ? 'text-red-300' : 'text-red-600'}`}>
          Something went wrong. Please try again, or DM @pharmacytoks.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-shimmer w-full py-3 rounded-xl bg-teal-500 text-white font-semibold text-sm hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-midnight transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? 'Sending…' : submitLabel}
      </button>
    </form>
  )
}
