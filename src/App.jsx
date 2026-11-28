import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Destinations from './components/Destinations.jsx'
import Features from './components/Features.jsx'
import Testimonials from './components/Testimonials.jsx'
import Newsletter from './components/Newsletter.jsx'
import Footer from './components/Footer.jsx'
import DestinationDialog from './components/DestinationDialog.jsx'
import { ArrowUpIcon } from './components/Icons.jsx'

function initialTheme() {
  const saved = window.localStorage.getItem('wanderly-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme)
  const [category, setCategory] = useState('All trips')
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(6)
  const [selectedTrip, setSelectedTrip] = useState(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('wanderly-theme', theme)
  }, [theme])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const items = document.querySelectorAll('.reveal:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [category, query, visibleCount])

  const scrollToTrips = () => document.querySelector('#destinations')?.scrollIntoView({ behavior: 'smooth' })

  const search = (value) => {
    setQuery(value)
    setCategory('All trips')
    setVisibleCount(6)
    scrollToTrips()
  }

  return (
    <>
      <a className="skip-link" href="#destinations">Skip to trips</a>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
        onPlanTrip={scrollToTrips}
      />
      <main>
        <Hero onSearch={search} />
        <Destinations
          category={category}
          onCategory={(value) => { setCategory(value); setVisibleCount(6) }}
          query={query}
          onQuery={(value) => { setQuery(value); setVisibleCount(6) }}
          visibleCount={visibleCount}
          onMore={() => setVisibleCount((count) => count + 6)}
          onSelect={setSelectedTrip}
        />
        <Features />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <button
        className={`back-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUpIcon />
      </button>
      <DestinationDialog trip={selectedTrip} onClose={() => setSelectedTrip(null)} />
    </>
  )
}
