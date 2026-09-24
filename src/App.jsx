import Logo from './Logo.jsx'
import ContactForm from './ContactForm.jsx'
import { COMPANY_NAME, TAGLINE, SURVEY_URL } from './config.js'

const steps = [
  {
    title: 'Import your rooms',
    body: 'Bring in each room’s device list via network discovery, a spreadsheet, or manual entry.',
  },
  {
    title: 'Match to an archetype',
    body: 'AI classifies every room — classroom, huddle room, boardroom, lecture hall — from its devices and how it’s used.',
  },
  {
    title: 'Generate in batch',
    body: 'A ready-to-deploy control program and touch-panel UI is produced for every room at once, in minutes.',
  },
  {
    title: 'Manage the fleet',
    body: 'A dashboard flags rooms that don’t fit a template, detects configuration drift, and tracks usage.',
  },
]

const benefits = [
  { stat: 'Minutes', label: 'to configure a room, not weeks of programmer time' },
  { stat: '1 → 200', label: 'identical rooms deployed from one validated template' },
  { stat: 'Fewer tickets', label: 'thanks to standardized, auditable configurations' },
]

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <Logo size={36} />
            <span>{COMPANY_NAME}</span>
          </a>
          <nav>
            <a href="#product">Product</a>
            <a href="#survey">Survey</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container">
            <Logo size={72} />
            <h1>{COMPANY_NAME}</h1>
            <p className="tagline">{TAGLINE}</p>
            <p className="lede">
              AI-assisted design and deployment of AV control systems for universities, school
              districts, and organizations that run many near-identical rooms.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={SURVEY_URL} target="_blank" rel="noopener noreferrer">
                Take our 5-minute survey
              </a>
              <a className="btn btn-secondary" href="#product">How it works</a>
            </div>
          </div>
        </section>

        <section id="product" className="section">
          <div className="container">
            <h2>The problem</h2>
            <p className="section-intro">
              Organizations with dozens or hundreds of AV-equipped rooms pay integrators tens of
              thousands of dollars and wait weeks to configure control systems for rooms that are
              often nearly identical to ones they’ve already built. Then every device swap or
              firmware update risks breaking a room — disrupting classes and meetings until a
              specialized programmer can fix it.
            </p>

            <h2>Our product</h2>
            <p className="section-intro">
              {COMPANY_NAME} turns a room’s device inventory and purpose into a standardized,
              ready-to-deploy control program and user interface in minutes — and does it in batch
              across an entire building, campus, or multi-site portfolio. Unlike traditional
              platforms that require a programmer to hand-build every room one at a time,{' '}
              {COMPANY_NAME} generates consistent, template-based systems at scale.
            </p>

            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title} className="card">
                  <span className="step-num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>

            <div className="benefits">
              {benefits.map((b) => (
                <div key={b.stat} className="benefit">
                  <strong>{b.stat}</strong>
                  <span>{b.label}</span>
                </div>
              ))}
            </div>

            <p className="audience">
              <strong>Built for:</strong> universities &amp; school districts, corporate facilities
              teams, healthcare systems, and government facilities.
            </p>
          </div>
        </section>

        <section id="survey" className="section section-accent">
          <div className="container survey-cta">
            <div>
              <h2>Help us build the right thing</h2>
              <p>
                Do you manage, support, or use AV rooms? Tell us how rooms are configured and
                maintained at your organization. It takes about five minutes.
              </p>
            </div>
            <a className="btn btn-light" href={SURVEY_URL} target="_blank" rel="noopener noreferrer">
              Take the survey →
            </a>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container narrow">
            <h2>Stay in touch</h2>
            <p className="section-intro">
              Interested in a pilot or want updates as we build? Leave your contact information.
            </p>
            <ContactForm />
          </div>
        </section>
      </main>
    </>
  )
}
