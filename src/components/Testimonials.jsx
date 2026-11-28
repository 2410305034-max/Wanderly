import { useEffect, useState } from 'react'
import { testimonials } from '../data/destinations.js'
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from './Icons.jsx'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % testimonials.length), 7000)
    return () => window.clearInterval(timer)
  }, [])

  const move = (step) => setIndex((current) => (current + step + testimonials.length) % testimonials.length)
  const active = testimonials[index]

  return (
    <section className="section stories" id="stories">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> Traveller stories</span>
            <h2>Good company, great stories</h2>
          </div>
          <p>Real notes from people who travelled with us — the bits they still talk about at dinner.</p>
        </div>

        <div className="story-card reveal" aria-live="polite">
          <div className="story-quote-mark" aria-hidden="true">“</div>
          <div className="story-stars" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, star) => <StarIcon key={star} />)}
          </div>
          <blockquote key={active.name}>{active.quote}</blockquote>
          <div className="story-person">
            <span className={`person-avatar ${active.tone}`}>{active.initials}</span>
            <div><strong>{active.name}</strong><small>{active.role}</small></div>
          </div>
        </div>

        <div className="story-controls reveal">
          <div className="dots" role="group" aria-label="Choose a story">
            {testimonials.map((item, dot) => (
              <button
                key={item.name}
                className={`dot ${dot === index ? 'is-active' : ''}`}
                onClick={() => setIndex(dot)}
                aria-label={`Show story ${dot + 1}`}
                aria-current={dot === index}
              />
            ))}
          </div>
          <div className="story-arrows">
            <button className="round-btn" onClick={() => move(-1)} aria-label="Previous story"><ChevronLeftIcon /></button>
            <button className="round-btn" onClick={() => move(1)} aria-label="Next story"><ChevronRightIcon /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
