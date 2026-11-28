import { CompassIcon, HeartIcon, ShieldIcon, UsersIcon } from './Icons.jsx'

const features = [
  {
    icon: CompassIcon,
    title: 'Routes with a reason',
    text: 'Every itinerary is walked, eaten and checked by someone on our team before it reaches you.',
  },
  {
    icon: UsersIcon,
    title: 'Small by design',
    text: 'Groups of six to twelve, so you get the guide, the view and the conversation — not a crowd.',
  },
  {
    icon: HeartIcon,
    title: 'Space to make it yours',
    text: 'Free days, flexible options and honest advice on what is worth your time.',
  },
  {
    icon: ShieldIcon,
    title: 'Clear from day one',
    text: 'No surprise charges. Transparent pricing, real support and a plan B when weather has other ideas.',
  },
]

export default function Features() {
  return (
    <section className="section why" id="why-us">
      <div className="container">
        <div className="why-panel">
          <div className="why-intro reveal">
            <span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Why Wanderly</span>
            <h2>Less tourism.<br />More travel.</h2>
            <p>We are a small team of travellers who got tired of cookie-cutter holidays. So we built the trips we wanted to take ourselves.</p>
            <div className="why-stats">
              <div><strong>38</strong><span>countries explored</span></div>
              <div><strong>2k+</strong><span>travellers hosted</span></div>
              <div><strong>92%</strong><span>come back again</span></div>
            </div>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }) => (
              <div className="feature-card reveal" key={title}>
                <span className="feature-icon"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
