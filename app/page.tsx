'use client'

import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Camera,
  BriefcaseBusiness,
  Clock3,
  Code2,
  Cpu,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
  Terminal,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react'

const REGISTRATION_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfPki5SWrvhR-SiUcEr3zroiDHF_YPwp0pcACISlwYMOlElhw/viewform'

const members = [
  { name: 'Qinghan Cheng', role: 'President', bio: "Hi guys, my name is Qinghan Cheng. I'm very excited to be the President of Hackathon for the 2026-2027 school year! Let's hope we have a nice year together. Fun fact: I like to draw.", image: 'https://qhsshackathon.github.io/QinghanHeadshot.png?auto=format&fit=crop&w=500&q=80' },
  { name: 'Sehaj Singh', role: 'Programming Director', bio: 'Really excited for the hackathon and the new hack hardware part of hack this year. Fun fact: I like Cha', image: 'https://qhsshackathon.github.io/SehajHeadshot.png?auto=format&fit=crop&w=500&q=80' },
  { name: 'Caleb Castillo', role: 'Social Media Director', bio: "Hey guys! Glad to be the Social Media Director this year! I've already been hard at work managing the club fair posts, along with the discord server!.", image: 'https://qhsshackathon.github.io/CalebHeadshot.jpeg?auto=format&fit=crop&w=500&q=80' },
  { name: 'Riddota Raha', role: 'Outreach Director', bio: "Heyy, I’m Riddota and I’m your Outreach Lead this year! Lets work together to make sure the Hackathon is lots of fun!", image: 'https://qhsshackathon.github.io/RiddotaHeadshot.png?auto=format&fit=crop&w=500&q=80' },
]

const gallery = [
  ['Midnight builds', 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80'],
  ['Demo day energy', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80'],
  ['Mentor office hours', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80'],
  ['Teams in flow', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80'],
  ['Shipping together', 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80'],
  ['Big ideas, small bugs', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80'],
  ['The final pitch', 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80'],
  ['After the awards', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80'],
]

const formatSteps = [
  ['01', 'Goal', 'Develop an idea, product, or vision that strengthens the connection between teachers and parents or between students and parents, helping families become more informed, involved, and connected to the school community.'],
  ['02', 'Build', 'Teams of 2 to 4 build around the Winter Hackathon topic—Parent-Teacher & Student-Parent Connection—across four award categories. The build window follows the familiar hackathon format unless the board changes it: around 5 hours.'],
  ['03', 'Presentations + prizes', 'Every team submits an ~4-minute video and presents their work, explains their choices, and answers judge questions. Scores are tallied and prizes go out at the end.'],
]

const tracks = [
  [
    'COMMUNICATION',
    'Best Communication Award',
    'It will be evaluated based on the video. The video will be approximately 4 minutes. The award will be based on how evenly they spread their section in the video and how deeply and feasible their project is.',
  ],
  [
    'SOFTWARE: BEGINNER',
    'Beginner Software Award',
    'This award is based on how impressive a team’s innovation is as an idea and a pitch instead of coding or implementation capacity, demonstrating how a team’s innovation and use of software allowed for an effective project. Intended for teams who create a presentation, sketch, or anything that enables parent-teacher or student-parent connection effectively without heavy software/systems.',
  ],
  [
    'SOFTWARE: ADVANCED',
    'Advanced Software Award',
    'This sectional award is based on how well you build the software—actual coding implementation and software output that works as a product, not just a pitch. Fundamentally: how much actual code did you write, how well can it work as a product, and is it an effective software implementation of your idea?',
  ],
  [
    'HARDWARE',
    'Hardware Award',
    'This award recognizes teams that put together the digital and physical world—most effectively integrating 3D modeling or CAD to build or demonstrate their solution. Evaluated on how easily the hardware interacts with software, creativity, and effectiveness.',
  ],
]

const awards = [
  'Best Communication Award',
  'Beginner Software Award',
  'Advanced Software Award',
  'Hardware Award',
]

const rubric = [
  ['It works', '25', 'The project runs live or functions as a clear, cohesive prototype.'],
  ['Justification', '25', 'Why this problem, why this approach, and what the team would change with more time.'],
  ['Implementation / Craft', '20', 'Code quality, CAD/3D design, or pitch depth—and every member can explain their part.'],
  ['Theme fit', '15', 'How directly the project boosts parent-teacher and student-parent connection and day-to-day involvement.'],
  ['Presentation', '15', 'Evenly distributed ~4-minute video/demo, clear delivery, and strong answers to questions.'],
]

const schedule = [
  ['08:00', 'Check-in + breakfast', 'Grab a badge, meet your team, and get your first caffeine fix.'],
  ['09:00', 'Opening ceremony', 'Rules, prompts, prizes, and the official countdown.'],
  ['10:00', 'Build begins', 'Turn the blank canvas into something useful, weird, or both.'],
  ['15:00', 'Presentations + judging', 'Four minutes to present, two minutes for judge questions.'],
  ['17:00', 'Showcase + awards', 'See the semester’s work, celebrate every launch, and award the winners.'],
]

const faqs = [
  ['Who can participate?', 'Any student with a drive to build and willingness to learn. No prior experience required.'],
  ['Do I need experience?', 'Not at all. With tracks like the Beginner Software Award and Best Communication Award, you can compete with a strong concept, sketch, or pitch—or dive into full code and CAD hardware.'],
  ['Do I need a team?', 'Come solo or bring up to three friends. We can also make balanced groups based on experience levels.'],
  ['What should I bring?', 'A laptop, charger, water bottle, and anything that helps you think. We provide food, Wi-Fi, and good energy.'],
  ['Is it free?', 'Yes. Registration is completely free thanks to our community sponsors.'],
  ['What are the prizes?', 'Awards across Communication, Beginner Software, Advanced Software, and Hardware—plus gear and bragging rights for a year.'],
]

const sponsors = [
  {
    name: 'Art of Problem Solving',
    logo: '/aops-logo.svg',
    url: 'https://artofproblemsolving.com',
  },
  {
    name: 'Hack Club',
    logo: '/hack-club-logo.png',
    url: 'https://hackclub.com',
  },
]

function SectionLabel({ children }: { children: string }) {
  return <p className="section-label"><span />{children}</p>
}

function Countdown() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    // Target: December 16, 2026, at 08:00:00 EST/EDT
    const targetDate = new Date('2026-12-16T08:00:00-05:00').getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((difference / 1000 / 60) % 60)
        const seconds = Math.floor((difference / 1000) % 60)

        setTime({ days, hours, minutes, seconds })
      } else {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="countdown" aria-label="Countdown to event">
      <span><b>{String(time.days).padStart(2, '0')}</b><small>days</small></span><i>:</i>
      <span><b>{String(time.hours).padStart(2, '0')}</b><small>hrs</small></span><i>:</i>
      <span><b>{String(time.minutes).padStart(2, '0')}</b><small>min</small></span><i>:</i>
      <span><b>{String(time.seconds).padStart(2, '0')}</b><small>sec</small></span>
    </div>
  )
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [member, setMember] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  useEffect(() => {
    const timer = setInterval(() => setMember((value) => (value + 1) % members.length), 5000)
    return () => clearInterval(timer)
  }, [])

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('submitting')
    const formData = new FormData(e.currentTarget)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()
      if (data.success) {
        setFormStatus('success')
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <main>
      <nav className="nav">
        <a href="#top" className="brand" aria-label="QHSS Hackathon home"><img className="brand-logo" src="/qhss-hackathon-logo.png" alt="QHSS Hackathon logo" /></a>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#theme" onClick={() => setMenuOpen(false)}>Theme</a>
          <a href="#people" onClick={() => setMenuOpen(false)}>People</a>
          <a href="#format" onClick={() => setMenuOpen(false)}>Format</a>
          <a href="#sponsors" onClick={() => setMenuOpen(false)}>Sponsors</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
        <a href="#register" className="nav-cta">Register <ArrowUpRight size={15} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </nav>

      <section className="hero section-pad" id="top">
        <div className="hero-orbit" />
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" />WINTER HACKATHON / PARENT-TEACHER &amp; STUDENT-PARENT CONNECTION</div>
          <h1>Build what<br /><em>matters.</em><span className="cursor">_</span></h1>
          <p className="hero-sub">5 hours. One challenge: Parent-Teacher &amp; Student-Parent Connection. 4 Awards.</p>
          <div className="hero-actions">
            <a className="button primary" href="#register">Register now <ArrowUpRight size={17} /></a>
            <a className="button secondary" href="#theme">Explore the event <ArrowDown size={16} /></a>
          </div>
          <div className="hero-meta">
            <span><CalendarDays size={15} /> DEC 16, 2026 / 08:00 EDT</span>
            <span><MapPin size={15} /> QHSS / JAMAICA</span>
            <span><Clock3 size={15} /> 5-HOURS OF DEVELOPING</span>
          </div>
        </div>
        <div className="countdown-wrap">
          <span className="countdown-label">EVENT STARTS IN</span>
          <Countdown />
        </div>
      </section>

      <section className="section-pad about" id="about">
        <div className="section-heading">
          <SectionLabel>01 / ABOUT</SectionLabel>
          <h2>Ideas are only<br /><span>the beginning.</span></h2>
        </div>
        <div className="about-content">
          <div className="about-intro">
            <p className="large-copy">QHSS Hackathon is where students stop waiting for permission and start making things.</p>
            <p>Hosted by QHSS Hack Club and the Hackathon Committee, we bring together high school builders of every skill level for one unforgettable day of learning, collaboration, and shipping. No grades. No gatekeeping. Just a room full of people who want to see what is possible.</p>
            <a className="text-link" href="#register">Get in the room <ArrowRight size={16} /></a>
          </div>
          <div className="stat-grid">
            <div><b>100<span>+</span></b><small>hackers</small></div>
            <div><b>5</b><small>hours</small></div>
            <div><b>~$1K</b><small>in prizes</small></div>
            <div><b>4</b><small>awards crowned</small></div>
          </div>
        </div>
        <div className="beginner-card" id="theme">
          <div className="icon-box"><Users /></div>
          <div>
            <SectionLabel>WINTER HACKATHON / TOPIC: PARENT-TEACHER &amp; STUDENT-PARENT CONNECTION</SectionLabel>
            <h3>Context &amp; Goal</h3>
            <p style={{ marginBottom: '12px' }}><strong style={{ color: '#eaf3ed' }}>Context:</strong> Even in a world shaped by digital media, communication between teachers and parents can still fall short. Parents may not have a clear picture of what is happening at school, how their children are performing day to day, or the stress they are experiencing. This gap can also exist between students and their parents, leaving families without the information they need to offer meaningful support.</p>
            <p><strong style={{ color: '#eaf3ed' }}>Goal:</strong> Develop an idea, product, or vision that strengthens the connection between teachers and parents or between students and parents, helping families become more informed, involved, and connected to the school community.</p>
          </div>
          <ArrowUpRight className="corner-arrow" />
        </div>
      </section>

      <section className="section-pad people-section" id="people">
        <div className="section-heading split">
          <div>
            <SectionLabel>02 / THE CREW</SectionLabel>
            <h2>Meet the people<br /><span>behind the magic.</span></h2>
          </div>
          <div className="carousel-controls">
            <button onClick={() => setMember((member - 1 + members.length) % members.length)} aria-label="Previous member"><ArrowLeft /></button>
            <button onClick={() => setMember((member + 1) % members.length)} aria-label="Next member"><ArrowRight /></button>
          </div>
        </div>
        <div className="member-card">
          <div className="member-image-wrap">
            <img src={members[member].image} alt={members[member].name} />
            <span className="image-tag">QHSS / 2026-27</span>
          </div>
          <div className="member-info">
            <span className="member-number">0{member + 1} / 0{members.length}</span>
            <div>
              <p className="role">{members[member].role}</p>
              <h3>{members[member].name}</h3>
              <p>{members[member].bio}</p>
            </div>
            <div className="dots">
              {members.map((_, index) => (
                <button key={index} className={index === member ? 'active' : ''} onClick={() => setMember(index)} aria-label={`Show member ${index + 1}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad format-section" id="format">
        <div className="section-heading">
          <SectionLabel>03 / THE FORMAT</SectionLabel>
          <h2>Make something<br /><span>worth showing.</span></h2>
        </div>
        <div className="format-steps">
          {formatSteps.map(([number, title, description]) => (
            <article className="format-step" key={title}>
              <span className="format-number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="tracks-heading">
          <SectionLabel>AWARDS &amp; CRITERIA</SectionLabel>
          <p>Every team tackles the Parent-Teacher &amp; Student-Parent Connection topic and competes across four specialized award categories based on their approach.</p>
        </div>
        <div className="track-grid">
          {tracks.map(([name, title, description]) => (
            <article className="track-card" key={name}>
              <span className="track-name">{name}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="judging-grid">
          <div>
            <SectionLabel>JUDGING</SectionLabel>
            <h3>~4 minute video.<br /><span>2 minutes of questions.</span></h3>
            <p>Videos are evaluated on how evenly team members split their sections and how deeply and feasibly their project addresses parent-teacher and student-parent connection.</p>
            <div className="award-list">
              <p>Winter Hackathon Awards</p>
              {awards.map((award) => <span key={award}>{award}</span>)}
            </div>
          </div>
          <div className="rubric">
            <div className="rubric-row rubric-head"><span>Category</span><span>Points</span><span>What judges look for</span></div>
            {rubric.map(([category, points, criteria]) => (
              <div className="rubric-row" key={category}>
                <strong>{category}</strong>
                <b>{points}</b>
                <span>{criteria}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section 
        className="section-pad sponsor-cta" 
        id="sponsors"
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '3.5rem', 
        }}
      >
        <div className="section-heading" style={{ marginBottom: 0 }}>
          <SectionLabel>04 / OUR SPONSORS</SectionLabel>
          <h2>Backed by<br /><span>builders &amp; leaders.</span></h2>
        </div>

        {/* Confirmed Sponsors Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            width: '100%',
          }}
        >
          {sponsors.map((sponsor) => (
            <a
              key={sponsor.name}
              href={sponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={sponsor.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: '#ffffff',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
            >
              <img
                src={sponsor.logo}
                alt={`${sponsor.name} logo`}
                style={{
                  maxHeight: '64px',
                  maxWidth: '180px',
                  objectFit: 'contain',
                }}
              />
            </a>
          ))}
        </div>

        {/* Become a Sponsor CTA */}
        <div className="sponsor-cta-body" style={{ marginTop: 0 }}>
          <p className="large-copy">Want to put your brand in the future? The next generation is already building—give them the tools and encouragement to go further.</p>
          <a className="button primary" href="#contact">Become a sponsor <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="section-pad faq-section" id="faq">
        <div className="section-heading split">
          <div>
            <SectionLabel>05 / QUESTIONS, ANSWERED</SectionLabel>
            <h2>Good to<br /><span>know.</span></h2>
          </div>
          <MessageCircle className="faq-icon" />
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={question}>
              <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                <span>0{index + 1}</span>{question}{openFaq === index ? <Minus /> : <Plus />}
              </button>
              {openFaq === index && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad register-section" id="register">
        <div className="section-heading">
          <SectionLabel>06 / REGISTER</SectionLabel>
          <h2>Save your<br /><span>spot.</span></h2>
        </div>
        <div className="register-card">
          <div className="register-copy">
            <p className="large-copy">Registration is free and takes about two minutes. Scan the QR code or use the button to open the form.</p>
            <a className="button primary" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">Open registration form <ArrowUpRight size={17} /></a>
          </div>
          <a className="register-qr" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the registration form">
            <img src="/registration-qr.png" alt="QR code linking to the QHSS Hackathon registration form" />
          </a>
        </div>
      </section>

      <section className="section-pad contact-section" id="contact" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <div className="section-heading">
          <SectionLabel>07 / GET IN TOUCH</SectionLabel>
          <h2>Send us a<br /><span>message.</span></h2>
        </div>
        <div style={{ maxWidth: '600px', margin: '0 auto', background: 'rgba(255, 255, 255, 0.02)', padding: '2.5rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          {formStatus === 'success' ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(0, 255, 136, 0.15)', color: '#00ff88', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                ✓
              </div>
              <h3 style={{ margin: 0, fontSize: '1.5rem', color: '#fff' }}>Message sent!</h3>
              <p style={{ color: '#aaa', maxWidth: '400px', margin: 0 }}>
                Thanks for reaching out to QHSS Hackathon. We’ll get back to you soon!
              </p>
              <button
                type="button"
                className="button secondary"
                onClick={() => setFormStatus('idle')}
                style={{ marginTop: '1rem', cursor: 'pointer' }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form 
              onSubmit={handleContactSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <input type="hidden" name="access_key" value="b63c418c-0c94-4972-9278-cd299a1a0d54" />
              <input type="hidden" name="subject" value="New Message from QHSS Hackathon Website" />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: '#888', letterSpacing: '0.05em' }}>YOUR NAME</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  placeholder="Alex Smith"
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.05)', 
                    border: '1px solid rgba(255, 255, 255, 0.15)', 
                    padding: '0.85rem 1rem', 
                    borderRadius: '8px', 
                    color: '#fff',
                    outline: 'none'
                  }} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: '#888', letterSpacing: '0.05em' }}>YOUR EMAIL</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  placeholder="alex@example.com"
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.05)', 
                    border: '1px solid rgba(255, 255, 255, 0.15)', 
                    padding: '0.85rem 1rem', 
                    borderRadius: '8px', 
                    color: '#fff',
                    outline: 'none'
                  }} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: '#888', letterSpacing: '0.05em' }}>MESSAGE</label>
                <textarea 
                  name="message" 
                  required 
                  rows={4}
                  placeholder="Ask us anything about the hackathon or sponsoring..."
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.05)', 
                    border: '1px solid rgba(255, 255, 255, 0.15)', 
                    padding: '0.85rem 1rem', 
                    borderRadius: '8px', 
                    color: '#fff',
                    outline: 'none',
                    resize: 'vertical'
                  }} 
                />
              </div>

              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

              {formStatus === 'error' && (
                <p style={{ color: '#ff6b6b', fontSize: '0.9rem', margin: 0 }}>
                  Something went wrong. Please try again or email hack.athon.qhss@gmail.com directly.
                </p>
              )}

              <button 
                type="submit" 
                disabled={formStatus === 'submitting'}
                className="button primary" 
                style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center', cursor: 'pointer', opacity: formStatus === 'submitting' ? 0.7 : 1 }}
              >
                {formStatus === 'submitting' ? 'Sending...' : <>Send Message <ArrowUpRight size={17} /></>}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="footer section-pad">
        <div className="footer-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '3rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a href="#top" className="brand" aria-label="QHSS Hackathon home">
              <img 
                className="brand-logo" 
                src="/qhss-hackathon-logo.png" 
                alt="QHSS Hackathon logo" 
                style={{ height: '144px', width: 'auto', objectFit: 'contain' }}
              />
            </a>
            <p style={{ margin: 0 }}>Make something worth<br />talking about.</p>
          </div>
          <div className="footer-register" style={{ maxWidth: '500px' }}>
            <SectionLabel>READY TO SHIP?</SectionLabel>
            <h2>Your next idea<br /><span>starts here.</span></h2>
            <a className="button primary" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', marginTop: '1rem' }}>Register now <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 QHSS HACK CLUB AND HACKATHON COMMITTEE</span>
          <span>JAMAICA, NY / USA</span>
          <div className="socials">
            <a href="https://github.com" aria-label="GitHub"><Code2 /></a>
            <a href="https://instagram.com/qhsshackathon/" aria-label="Instagram"><Camera /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><BriefcaseBusiness /></a>
            <a href="mailto:hack.athon.qhss@gmail.com" aria-label="Email"><Mail /></a>
          </div>
        </div>
      </footer>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close gallery"><X /></button>
          <img src={gallery[lightbox][1]} alt={gallery[lightbox][0]} onClick={(event) => event.stopPropagation()} />
          <p>{gallery[lightbox][0]}</p>
        </div>
      )}
    </main>
  )
}