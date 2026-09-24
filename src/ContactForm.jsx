import { useState } from 'react'
import { CONTACT_FORM_ENDPOINT } from './config.js'

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    if (!CONTACT_FORM_ENDPOINT) {
      console.log('Contact form submission:', Object.fromEntries(data))
      setStatus('sent')
      form.reset()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <h3>Thanks — we'll be in touch.</h3>
        <p>We'll reach out as we open up early pilot slots.</p>
        <button className="btn btn-secondary" onClick={() => setStatus('idle')}>
          Submit another response
        </button>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label>
          Name *
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label>
          Email *
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="field-row">
        <label>
          Organization
          <input name="organization" type="text" autoComplete="organization" />
        </label>
        <label>
          Role
          <select name="role" defaultValue="">
            <option value="" disabled>Select one…</option>
            <option>AV / IT staff</option>
            <option>Facilities / real estate</option>
            <option>AV integrator</option>
            <option>Faculty / end user</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label>
        Approximate number of AV rooms you manage
        <input name="rooms" type="number" min="0" inputMode="numeric" />
      </label>
      <label>
        Anything else you'd like to share?
        <textarea name="message" rows="4" />
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Keep me posted'}
      </button>
      {status === 'error' && (
        <p className="form-error" role="alert">
          Something went wrong sending your info. Please try again.
        </p>
      )}
    </form>
  )
}
