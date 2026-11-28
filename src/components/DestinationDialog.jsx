import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CloseIcon, PinIcon, StarIcon } from './Icons.jsx'

export default function DestinationDialog({ trip, onClose }) {
  const dialogRef = useRef(null)
  const [requested, setRequested] = useState(false)

  useEffect(() => {
    setRequested(false)
    if (trip && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal()
  }, [trip])

  const close = () => dialogRef.current?.close()

  return (
    <dialog className="trip-dialog" ref={dialogRef} onClose={onClose} onClick={(event) => {
      if (event.target === dialogRef.current) close()
    }}>
      {trip && (
        <div className="dialog-inner">
          <button className="dialog-close" onClick={close} aria-label="Close trip details"><CloseIcon /></button>
          <div className="dialog-cover" style={{ background: trip.gradient }}>
            <img
              src={trip.image}
              alt={`${trip.name}, ${trip.country}`}
              onError={(event) => { event.currentTarget.style.display = 'none' }}
            />
          </div>
          <div className="dialog-content">
            <span className="eyebrow"><span className="eyebrow-line" /> {trip.category} &middot; {trip.nights} nights</span>
            <h2>{trip.name}</h2>
            <p className="dialog-location"><PinIcon /> {trip.country} <span className="dialog-rating"><StarIcon /> {trip.rating}</span></p>
            <p className="dialog-desc">{trip.description}</p>
            <h3>What's included</h3>
            <ul className="dialog-list">
              {trip.highlights.map((item) => <li key={item}><CheckIcon className="icon-sm" /> {item}</li>)}
            </ul>
            <div className="dialog-actions">
              <div className="price"><span>from</span> ${trip.price.toLocaleString()}<small> / person</small></div>
              <button className="btn btn-primary" onClick={() => setRequested(true)} disabled={requested}>
                {requested ? 'Request sent' : 'Plan this trip'}
              </button>
            </div>
            <p className={`dialog-status ${requested ? 'is-active' : ''}`} role="status">
              {requested && 'Thanks! A travel designer will email you with the next steps.'}
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}
