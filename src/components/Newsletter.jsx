import { useState } from 'react'
import { ArrowRightIcon, CheckIcon, SendIcon } from './Icons.jsx'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const submit = (event) => {
    event.preventDefault()
    setStatus(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'success' : 'error')
  }

  return (
    <section className="section newsletter-wrap" id="newsletter">
      <div className="container">
        <div className="newsletter reveal">
          <div className="newsletter-copy">
            <span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> The wander letter</span>
            <h2>A little inspiration, once a month.</h2>
            <p>Place notes, honest guides and the occasional very good photograph. No noise, unsubscribe anytime.</p>
          </div>
          <form className="newsletter-form" onSubmit={submit} noValidate>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <div className="newsletter-field">
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => { setEmail(event.target.value); setStatus('idle') }}
                aria-invalid={status === 'error'}
              />
              <button className="btn btn-light" type="submit">
                Subscribe <SendIcon className="icon-sm" />
              </button>
            </div>
            <p className={`form-status ${status}`} role="status">
              {status === 'success' && <><CheckIcon className="icon-sm" /> You're on the list. Welcome aboard.</>}
              {status === 'error' && 'Please enter a valid email address.'}
              {status === 'idle' && 'Join 12,000+ curious travellers.'}
            </p>
          </form>
          <div className="newsletter-art" aria-hidden="true">
            <span className="art-ring" /><span className="art-ring art-ring-two" />
            <ArrowRightIcon />
          </div>
        </div>
      </div>
    </section>
  )
}
