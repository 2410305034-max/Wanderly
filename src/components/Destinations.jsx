import { useState } from 'react'
import { categories, destinations } from '../data/destinations.js'
import { ArrowRightIcon, CheckIcon, HeartIcon, PinIcon, SearchIcon, StarIcon } from './Icons.jsx'

export default function Destinations({ category, onCategory, query, onQuery, visibleCount, onMore, onSelect }) {
  const [saved, setSaved] = useState([])

  const filtered = destinations.filter((trip) => {
    const matchesCategory = category === 'All trips' || trip.category === category
    const text = `${trip.name} ${trip.country} ${trip.category} ${trip.tag}`.toLowerCase()
    return matchesCategory && text.includes(query.toLowerCase())
  })
  const shown = filtered.slice(0, visibleCount)

  const toggleSaved = (id) => {
    setSaved((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  const reset = () => {
    onCategory('All trips')
    onQuery('')
  }

  return (
    <section className="section destinations" id="destinations">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> Explore</span>
            <h2>Trips worth the packing</h2>
          </div>
          <p>Handpicked journeys with a good balance of plan and possibility. Filter by what you love, then make it yours.</p>
        </div>

        <div className="filter-row reveal">
          <div className="chips" role="group" aria-label="Filter trips by type">
            {categories.map((item) => (
              <button
                key={item}
                className={`chip ${category === item ? 'is-active' : ''}`}
                onClick={() => onCategory(item)}
                aria-pressed={category === item}
              >
                {category === item && <CheckIcon className="icon-sm" />}
                {item}
              </button>
            ))}
          </div>
          <label className="filter-search">
            <span className="sr-only">Search destinations</span>
            <SearchIcon />
            <input
              type="search"
              placeholder="Search a place..."
              value={query}
              onChange={(event) => onQuery(event.target.value)}
            />
          </label>
        </div>

        <p className="result-count reveal" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'trip' : 'trips'} found
          {saved.length > 0 && <span> &middot; {saved.length} saved to your list</span>}
        </p>

        {shown.length > 0 ? (
          <div className="trip-grid">
            {shown.map((trip) => {
              const isSaved = saved.includes(trip.id)
              return (
                <article className="trip-card reveal" key={trip.id}>
                  <div className="trip-image" style={{ background: trip.gradient }}>
                    <img
                      src={trip.image}
                      alt={`${trip.name}, ${trip.country}`}
                      loading="lazy"
                      onError={(event) => { event.currentTarget.style.display = 'none' }}
                    />
                    <span className="trip-tag">{trip.tag}</span>
                    <button
                      className={`save-btn ${isSaved ? 'is-saved' : ''}`}
                      onClick={() => toggleSaved(trip.id)}
                      aria-label={`${isSaved ? 'Remove' : 'Save'} ${trip.name} ${isSaved ? 'from' : 'to'} your list`}
                      aria-pressed={isSaved}
                    >
                      <HeartIcon />
                    </button>
                  </div>
                  <div className="trip-body">
                    <div className="trip-top">
                      <h3>{trip.name}</h3>
                      <span className="rating"><StarIcon /> {trip.rating}</span>
                    </div>
                    <p className="trip-location"><PinIcon /> {trip.country} &middot; {trip.nights} nights</p>
                    <p className="trip-desc">{trip.description}</p>
                    <div className="trip-footer">
                      <p className="price"><span>from</span> ${trip.price.toLocaleString()}<small> / person</small></p>
                      <button className="text-link" onClick={() => onSelect(trip)}>
                        Explore <ArrowRightIcon className="icon-sm" />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="empty-state reveal">
            <h3>No trips match that search</h3>
            <p>Try another place, or clear the filters to see every journey.</p>
            <button className="btn btn-outline" onClick={reset}>Show all trips</button>
          </div>
        )}

        {visibleCount < filtered.length && (
          <div className="center-row reveal">
            <button className="btn btn-outline" onClick={onMore}>
              Show all {filtered.length} trips <ArrowRightIcon className="icon-sm" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
