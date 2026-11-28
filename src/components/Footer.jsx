import { ArrowRightIcon, GlobeIcon, HeartIcon, InstagramIcon, SendIcon } from './Icons.jsx'

const columns = [
  { title: 'Explore', links: ['Mountain trips', 'Beach escapes', 'City breaks', 'Nature & wild'] },
  { title: 'Company', links: ['Our story', 'How it works', 'Travel FAQs', 'Journal'] },
  { title: 'Good to know', links: ['Responsible travel', 'Group departures', 'Private trips', 'Contact us'] },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Wanderly home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M4 23 12 8l6 11 3.4-5.6L28 23H4Z" fill="currentColor" />
                <circle cx="23" cy="8" r="3" fill="#fbbf24" />
              </svg>
            </span>
            <span>wanderly<span className="brand-dot">.</span></span>
          </a>
          <p>Small-group journeys for people who would rather find a place than tick one off.</p>
          <div className="socials">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><GlobeIcon /></a>
            <a href="mailto:hello@wanderly.travel" aria-label="Email us"><SendIcon /></a>
          </div>
        </div>
        {columns.map((column) => (
          <nav className="footer-column" key={column.title} aria-label={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => <li key={link}><a href="#destinations">{link}</a></li>)}
            </ul>
          </nav>
        ))}
        <div className="footer-cta">
          <h3>Ready when you are</h3>
          <p>Tell us your dates and we will find the right trip.</p>
          <a className="btn btn-outline btn-footer" href="mailto:hello@wanderly.travel">
            Say hello <ArrowRightIcon className="icon-sm" />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Wanderly. Made for the curious.</p>
        <p className="footer-note"><HeartIcon className="icon-sm" /> Travel gently, stay curious.</p>
      </div>
    </footer>
  )
}
