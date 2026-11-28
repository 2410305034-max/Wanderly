import { useState } from 'react'
import { ArrowRightIcon, PinIcon, SearchIcon, StarIcon } from './Icons.jsx'

export default function Hero({ onSearch }) {
  const [value, setValue] = useState('')

  const submit = (event) => {
    event.preventDefault()
    onSearch(value.trim())
  }

  return (
    <section className="hero" id="top">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow reveal"><span className="eyebrow-line" /> Small groups. Big places.</span>
          <h1 className="reveal">Go somewhere that stays with you.</h1>
          <p className="hero-lead reveal">
            Thoughtfully designed trips for curious people. We find the quiet corners, the local tables and the views worth waking up early for.
          </p>

          <form className="hero-search reveal" onSubmit={submit} role="search">
            <label className="sr-only" htmlFor="hero-destination">Where do you want to go?</label>
            <span className="hero-search-icon"><SearchIcon /></span>
            <input
              id="hero-destination"
              type="search"
              placeholder="Where do you want to go?"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <button className="btn btn-primary" type="submit">
              Explore <ArrowRightIcon className="icon-sm" />
            </button>
          </form>

          <div className="hero-meta reveal">
            <div className="avatar-stack" aria-hidden="true">
              <span>AS</span><span>RM</span><span>MI</span><span>+2k</span>
            </div>
            <p><strong>4.9 / 5</strong> from 2,000+ happy travellers</p>
          </div>
        </div>

        <div className="hero-visual reveal" aria-hidden="true">
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
              alt=""
              onError={(event) => { event.currentTarget.style.display = 'none' }}
            />
          </div>
          <div className="floating-card floating-card-top">
            <span className="float-icon"><PinIcon /></span>
            <div><small>Next departure</small><strong>Dolomites, Italy</strong></div>
          </div>
          <div className="floating-card floating-card-bottom">
            <span className="float-star"><StarIcon /></span>
            <div><small>Traveller rating</small><strong>4.9 exceptional</strong></div>
          </div>
          <div className="hero-stamp">EST. 2014</div>
        </div>
      </div>

      <div className="container">
        <div className="trust-bar reveal">
          <span>Trusted by travellers from</span>
          <strong>NATIONAL GEOGRAPHIC</strong>
          <strong>Condé Nast</strong>
          <strong>THE TRAVEL EDIT</strong>
          <strong>lonely planet</strong>
        </div>
      </div>
    </section>
  )
}
