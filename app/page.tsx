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
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
  Users,
  X,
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
  ['01', 'Understand the challenge', 'Create an idea or product that improves the Parent ↔ Teacher and Parent ↔ Student connection. Think about who needs it, what communication problem it solves, and whether people can use it easily.'],
  ['02', 'Develop your idea', 'Build a solution in the format that makes sense for your team. It could be a software concept, a working program, a hardware prototype, a 3D model, CAD design, or a combination.'],
  ['03', 'Record your video', 'Submit a video no longer than 2 minutes and 30 seconds. Explain the problem, introduce your idea, show how it works, and describe what comes next.'],
]

const tracks = [
  [
    'COMMUNICATION',
    'Best Communication Award',
    'Judged through the team video: how evenly the team divides the presentation, and how thoughtful, detailed, and feasible the project idea is.',
  ],
  [
    'SOFTWARE',
    'Software Award',
    'Focuses on the idea and the pitch. A slide deck, sketch, or outline can communicate the solution; heavy coding is not required.',
  ],
  [
    'HARDWARE',
    'Hardware Award',
    'Recognizes projects using 3D models, CAD, or circuits. Consider how the physical hardware connects and works with software.',
  ],
  [
    'OVERALL',
    'Best Overall Award',
    'Recognizes the project with the strongest overall potential, considering its communication, software, and hardware elements.',
  ],
]

const additionalAwards = [
  ['Best UI Award', 'Visual appeal and an interface that is easy to access and use.'],
  ['Most Creative Award', 'An original, imaginative idea with distinctive features.'],
  ['Most Accessible Award', 'A feasible, inclusive solution with clear features that anyone can use.'],
  ['Highest Scalability', 'The strongest potential to continue and grow beyond the hackathon.'],
  ['Best Planning Award', 'The thought and preparation invested in the project.'],
  ['Best Slide Deck', 'The clearest and most engaging slideshow.'],
]

// The dedicated Video Guide slide says 2:30 maximum. Another awards slide mentions
// an approximately 4-minute video; this page follows the explicit Video Guide breakdown.
const videoGuide = [
  ['Problem', '30 sec', 'Explain the communication problem your project addresses.'],
  ['Your idea', '30 sec', 'Introduce your solution and what it is meant to do.'],
  ['How does it work?', '60 sec', 'Demonstrate the idea, product, or prototype.'],
  ['What’s next?', '30 sec', 'Explain the next steps or how the project could develop.'],
]

const schedule = [
  ['8:00–8:45', 'Period 1 · Doors open', 'Students enter the gym, settle in, and find their teams.'],
  ['8:47–9:34', 'Period 2 · Welcome and theme', 'Warm-up, introduction of the slides and theme, plan for the day, Q&A, team discussion, and guest speaker.'],
  ['9:37–11:58', 'Periods 3–5 · Build', 'Teams begin building their projects.'],
  ['12:01–12:46', 'Period 6 · Lunch', 'Students may go to the lunch room for food before returning for final presentations. Lunch is only during Period 6.'],
  ['12:48–1:33', 'Period 7 · Submission and semifinal selection', 'Final code and videos are due. Judges review submissions and select 7–8 teams for the on-stage final. Teams are told whether they qualify.'],
  ['1:36–2:00', 'Period 8 · Final demos and awards', 'Final demos, judging, and awards. The four category winners qualify for the district hackathon.'],
]

const judges = ['Qinghan', 'Sehaj', 'Shayaan', 'Sofia', 'Caleb']

const faqs = [
  ['Who can participate?', 'Any student with a drive to build and willingness to learn. No prior experience required.'],
  ['Do I need experience?', 'No. The Software Award can recognize a strong idea and pitch; heavy coding is not required. Hardware and software implementations are also welcome.'],
  ['Do I need a team?', 'Come solo or bring up to three friends. We can also make balanced groups based on experience levels.'],
  ['What should the video include?', 'A maximum 2:30 video: 30 seconds for the problem, 30 seconds for your idea, 60 seconds showing how it works, and 30 seconds for what comes next.'],
  ['What are the awards?', 'Best Communication, Software, Hardware, and Best Overall, along with additional awards for UI, creativity, accessibility, scalability, planning, and slide decks.'],
  ['What are the prizes?', 'The slideshow lists laptops, headphones, blind boxes, plushies, and other prizes.'],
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
          <a href="#event-day" onClick={() => setMenuOpen(false)}>Schedule</a>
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
          <p className="hero-sub">One challenge: Parent ↔ Teacher and Parent ↔ Student Connection. Four main awards. One day to build something that matters.</p>
          <div className="hero-actions">
            <a className="button primary" href="#register">Register now <ArrowUpRight size={17} /></a>
            <a className="button secondary" href="#theme">Explore the event <ArrowDown size={16} /></a>
          </div>
          <div className="hero-meta">
            <span><CalendarDays size={15} /> DEC 16, 2026 / 08:00 EDT</span>
            <span><MapPin size={15} /> QHSS / JAMAICA</span>
            <span><Clock3 size={15} /> 08:00 AM–2:00 PM</span>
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
            <p className="large-copy">We are the QHSS Hackathon Committee. Our goal is to give students a real place to experiment with coding, build projects, and work through problems as a team.</p>
            <p>Through coding and spreading STEM, we want to increase interest in STEM and computer science at our school. The Winter Hackathon gives students a shared challenge and a place to turn their ideas into something they can present.</p>
            <a className="text-link" href="#register">Get in the room <ArrowRight size={16} /></a>
          </div>
          <div className="stat-grid">
            <div><b>4</b><small>main awards</small></div>
            <div><b>2:30</b><small>video limit</small></div>
            <div><b>7–8</b><small>finalist teams</small></div>
            <div><b>4</b><small>district qualified teams</small></div>
          </div>
        </div>
        <div className="beginner-card" id="theme">
          <div className="icon-box"><Users /></div>
          <div>
            <SectionLabel>WINTER HACKATHON / TOPIC: PARENT ↔ TEACHER &amp; PARENT ↔ STUDENT CONNECTION</SectionLabel>
            <h3>Context &amp; Goal</h3>
            <p style={{ marginBottom: '12px' }}><strong style={{ color: '#eaf3ed' }}>Context:</strong> Even in the world of digital media, the connection between teachers and parents can still be lacking when it comes to what is happening at school and students’ day-to-day performance. There can also be a lack of communication between students and parents. Many parents do not know enough about their children’s performance at school or the stress they experience, which can make it harder for them to provide the support students need.</p>
            <p><strong style={{ color: '#eaf3ed' }}>Goal:</strong> Make an idea, product, or vision that strengthens the connection between parents and teachers or between students and parents, helping everyone become more involved in the school community.</p>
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
            <SectionLabel>FOUR MAIN AWARDS</SectionLabel>
            <h3>Build an idea<br /><span>with real potential.</span></h3>
            <p>The four main award categories recognize communication, software, hardware, and the project’s overall potential. The four category winners move on to qualify for the district hackathon.</p>
            <div className="award-list">
              <p>Prizes listed in the slideshow</p>
              <span>Laptops</span>
              <span>Headphones</span>
              <span>Blind boxes</span>
              <span>Plushies and more</span>
            </div>
          </div>
          <div>
            <SectionLabel>VIDEO GUIDE · 2:30 MAXIMUM</SectionLabel>
            <div className="rubric">
              <div className="rubric-row rubric-head"><span>Video section</span><span>Time</span><span>What to include</span></div>
            {videoGuide.map(([section, time, description]) => (
              <div className="rubric-row" key={section}>
                <strong>{section}</strong>
                <b>{time}</b>
                <span>{description}</span>
              </div>
              ))}
            </div>
          </div>
        </div>
        <div className="tracks-heading" style={{ marginTop: '3rem' }}>
          <SectionLabel>ADDITIONAL AWARDS</SectionLabel>
          <p>These awards recognize specific strengths beyond the four main categories.</p>
        </div>
        <div className="track-grid">
          {additionalAwards.map(([title, description]) => (
            <article className="track-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="tracks-heading" style={{ marginTop: '3rem' }}>
          <SectionLabel>KEY QUESTIONS TO CONSIDER</SectionLabel>
          <p>Use these questions while developing your project.</p>
        </div>
        <div className="track-grid">
          <article className="track-card">
            <span className="track-name">01 / AUDIENCE</span>
            <h3>Who is it for?</h3>
            <p>Think about a parent who works nights or a teacher with too many classes. Keep the people who will use your project in mind.</p>
          </article>
          <article className="track-card">
            <span className="track-name">02 / PROBLEM</span>
            <h3>What’s the actual problem?</h3>
            <p>There are already many apps. Ask why they are not being used and why they do not solve the communication problem.</p>
          </article>
          <article className="track-card">
            <span className="track-name">03 / ACCESSIBILITY</span>
            <h3>How accessible is it?</h3>
            <p>Make the experience easy to navigate. People should not have to struggle just to open or use the tool.</p>
          </article>
        </div>
        <div className="beginner-card" style={{ marginTop: '2rem' }}>
          <div className="icon-box"><Sparkles /></div>
          <div>
            <SectionLabel>EXAMPLE CONCEPT</SectionLabel>
            <h3>A teacher’s post-it, delivered to your phone.</h3>
            <p>The slideshow’s example: a teacher sticks a post-it, and it appears on the family’s fridge—or, more practically, on their phone. Use it as inspiration, not as a required solution.</p>
          </div>
        </div>
      </section>

      <section className="section-pad format-section" id="event-day">
        <div className="section-heading">
          <SectionLabel>04 / EVENT DAY</SectionLabel>
          <h2>From doors open<br /><span>to the final demo.</span></h2>
        </div>
        <div className="tracks-heading">
          <SectionLabel>DECEMBER 16 · EVENT SCHEDULE</SectionLabel>
          <p>The schedule follows the school-day periods listed in the presentation.</p>
        </div>
        <div className="format-steps">
          {schedule.map(([time, title, description], index) => (
            <article className="format-step" key={title}>
              <span className="format-number">0{index + 1}</span>
              <div>
                <span className="track-name">{time}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="judging-grid" style={{ marginTop: '3rem' }}>
          <div>
            <SectionLabel>GUEST SPEAKER</SectionLabel>
            <h3>Liam Corcoran</h3>
            <p>The Knowledge Society NYC · Director &amp; Founder of oK</p>
          </div>
          <div>
            <SectionLabel>JUDGES</SectionLabel>
            <h3>Meet the judging panel.</h3>
            <p>{judges.join(' · ')}</p>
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
          <SectionLabel>05 / OUR SPONSORS</SectionLabel>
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
            <SectionLabel>06 / QUESTIONS, ANSWERED</SectionLabel>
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
          <SectionLabel>07 / REGISTER</SectionLabel>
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
          <SectionLabel>08 / GET IN TOUCH</SectionLabel>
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
