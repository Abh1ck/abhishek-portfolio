import ChatWidget from './components/ChatWidget'

import { useEffect, useState } from 'react'
import './App.css'
import CacheXPreview from './components/CacheXPreview'
import GRISection from './components/GRISection'
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  FileTextIcon,
  MailIcon,
  MaximizeIcon,
  MenuIcon,
} from './components/Icons'
import Lightbox from './components/Lightbox'
import MediKioskPreview from './components/MediKioskPreview'
import SIHSection from './components/SIHSection'
import {
  alteraEvent,
  certifications,
  featuredProjects,
  navItems,
  profile,
  secondaryProjects,
  skillCategories,
} from './data/portfolioData'

const verifiedDocuments = [
  {
    src: '/images/sih/sih-certificate.jpg',
    title: 'Smart India Hackathon 2026 Certificate',
    meta: '11–12 Sep 2026 · JAIN University',
    description:
      'Certificate of Participation for the Smart India Hackathon 2026 Internal Hackathon at Faculty of Engineering and Technology, JAIN University.',
  },
  {
    src: '/images/certi.png',
    title: 'GRI Operations Co-Lead Selection Letter',
    meta: 'Issued 25 Sep 2026 · AY 2026–2027',
    description:
      'Official appointment letter as Operations Co-Lead for the Centre for Grassroots Research and Innovations (Centre for GRI).',
  },
]

const CURRENT_YEAR = new Date().getFullYear()

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formStatus, setFormStatus] = useState({ type: '', text: '', mailto: '' })
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [lightboxState, setLightboxState] = useState({ items: [], index: null })

  useEffect(() => {
    const sections = ['home', ...navItems.map((item) => item.id)]

    const onScroll = () => {
      const marker = window.scrollY + 140
      let current = 'home'

      sections.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= marker) {
          current = id
        }
      })

      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 },
    )

    nodes.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const openLightbox = (items, index) => {
    setLightboxState({ items, index })
  }

  const closeLightbox = () => {
    setLightboxState({ items: [], index: null })
  }

  const selectLightboxIndex = (index) => {
    setLightboxState((prev) => ({ ...prev, index }))
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  function handleContactSubmit(event) {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    if (!name || !email || !message) {
      setFormStatus({ type: 'error', text: 'Please fill in your name, email, and message.', mailto: '' })
      return
    }

    const subject = `Portfolio inquiry from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const mailtoUrl =
      `mailto:${profile.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`

    const gmailUrl =
      'https://mail.google.com/mail/?view=cm&fs=1' +
      `&to=${encodeURIComponent(profile.email)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`

    const emailWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer')

    if (emailWindow) {
      setFormStatus({
        type: 'success',
        text: 'Gmail draft opened in a new tab. Review your message and send when ready.',
        mailto: mailtoUrl,
      })
    } else {
      setFormStatus({
        type: 'error',
        text: 'Pop-up was blocked by your browser. Use your default mail client instead.',
        mailto: mailtoUrl,
      })
    }
  }

  return (
    <div className="site-shell" id="home">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">AK</span>
            <span className="brand-name">{profile.name}</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>

          <nav className={`nav-menu ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            <div className="nav-links">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  className={activeSection === item.id ? 'nav-link is-active' : 'nav-link'}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="nav-utilities">
              <a
                className="nav-text-link"
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                <span>Resume</span>
                <ArrowUpRightIcon />
              </a>
              <a className="button button-secondary button-sm" href="#contact" onClick={closeMenu}>
                Contact me
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-grid">
            <div className="hero-copy" data-reveal>
              <p className="hero-identity mono-muted">
                {profile.name} · {profile.location}
              </p>

              <h1>Software engineering and AI/ML foundations</h1>

              <p className="hero-lead">
                Second-year B.Tech Computer Science and Engineering student at{' '}
                {profile.university}. I build practical web interfaces, systems simulations, and
                data-driven projects while sharpening algorithms and contributing to campus
                engineering teams.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  <span>View projects</span>
                  <ArrowUpRightIcon />
                </a>
                <a className="button button-secondary" href="#contact">
                  <span>Contact me</span>
                </a>
              </div>

              <div className="hero-links" aria-label="External profiles and resume">
                <a className="inline-link" href={profile.github} target="_blank" rel="noreferrer">
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </a>
                <a className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon />
                </a>
                <a className="inline-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <FileTextIcon />
                  <span>View resume</span>
                </a>
                <a
                  className="inline-link"
                  href={profile.resumeUrl}
                  download="Abhishek-Kumar-Resume.pdf"
                >
                  <DownloadIcon />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <aside className="hero-profile-card" data-reveal>
              <div className="hero-portrait-frame">
                <img
                  src={profile.portrait}
                  alt="Portrait of Abhishek Kumar"
                  className="hero-portrait"
                  fetchPriority="high"
                />
                <div className="hero-portrait-fade" aria-hidden="true" />
              </div>

              <dl className="hero-spec-list">
                <div>
                  <dt>Degree</dt>
                  <dd className="tabular">B.Tech CSE · {profile.tenure}</dd>
                </div>
                <div>
                  <dt>Institution</dt>
                  <dd>JAIN University, Bengaluru</dd>
                </div>
                <div>
                  <dt>Community</dt>
                  <dd>Operations Co-Lead, GRI</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-head" data-reveal>
            <span className="section-index tabular">01</span>
            <div className="section-head-copy">
              <p className="section-kicker">About</p>
              <h2>Grounded in fundamentals, learning through shipping</h2>
            </div>
          </div>

          <div className="about-layout" data-reveal>
            <div className="about-narrative">
              <p>
                I am pursuing a Bachelor of Technology in Computer Science and Engineering at{' '}
                {profile.university}, Bengaluru (2025–2029), with semester grades of{' '}
                <span className="tabular">7.5</span> SGPA in Semester 1 and{' '}
                <span className="tabular">8.0</span> SGPA in Semester 2.
              </p>
              <p>
                My technical work spans Python data analysis, C++ Data Structures and Algorithms,
                frontend engineering with React and JavaScript, and early machine learning
                research. Outside coursework, I participate in hackathons and co-lead operations at
                the Centre for Grassroots Research and Innovations (GRI).
              </p>
            </div>

            <div className="about-meta-panel">
              <div className="meta-row">
                <span className="meta-key">Coursework</span>
                <span className="meta-val">
                  Data Structures & Algorithms, Programming Fundamentals, Web Development
                </span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Focus areas</span>
                <span className="meta-val">
                  AI/ML engineering, software systems, responsive web interfaces
                </span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Daily practice</span>
                <span className="meta-val">
                  Consistent DSA problem solving across GeeksforGeeks and LeetCode
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-head" data-reveal>
            <span className="section-index tabular">02</span>
            <div className="section-head-copy">
              <p className="section-kicker">Featured projects</p>
              <h2>Selected engineering and research work</h2>
            </div>
          </div>

          <div className="featured-stack">
            {featuredProjects.map((project) => (
              <article className="featured-project-card" key={project.id} data-reveal>
                <div className="featured-project-copy">
                  <div className="project-meta-top">
                    <span className="mono-label tabular">{project.index}</span>
                    <span className="mono-muted">{project.domain}</span>
                  </div>

                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <ul className="structured-list">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span className="tag-chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      className="button button-secondary button-sm"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>GitHub repository</span>
                      <ArrowUpRightIcon />
                    </a>
                    {project.demoUrl && (
                      <a
                        className="button button-primary button-sm"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Live application</span>
                        <ArrowUpRightIcon />
                      </a>
                    )}
                  </div>
                </div>

                <div className="featured-project-visual">
                  {project.kind === 'cachex' && <CacheXPreview />}
                  {project.kind === 'medikiosk' && (
                    <MediKioskPreview screens={project.screens} onOpenLightbox={openLightbox} />
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="secondary-projects-grid" data-reveal>
            {secondaryProjects.map((project) => (
              <article className="secondary-project-card" key={project.id}>
                <div className="project-meta-top">
                  <span className="mono-label tabular">{project.index}</span>
                  <span className="mono-muted">{project.status}</span>
                </div>

                <div className="secondary-project-body">
                  <p className="mono-muted project-domain-line">{project.domain}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>

                <div className="secondary-project-foot">
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span className="tag-chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="secondary-project-links">
                    {project.repoUrl ? (
                      <a
                        className="inline-link"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>GitHub</span>
                        <ArrowUpRightIcon />
                      </a>
                    ) : (
                      <span className="mono-muted">Dataset exploration</span>
                    )}

                    {project.demoUrl && (
                      <a
                        className="inline-link"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Live site</span>
                        <ArrowUpRightIcon />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-head" data-reveal>
            <span className="section-index tabular">03</span>
            <div className="section-head-copy">
              <p className="section-kicker">Technical toolkit</p>
              <h2>Languages, frameworks, and CS foundations</h2>
            </div>
          </div>

          <div className="skills-matrix" data-reveal>
            {skillCategories.map((category) => (
              <section className="skill-group" key={category.title}>
                <div className="skill-group-header">
                  <span className="mono-label tabular">{category.index}</span>
                  <h3>{category.title}</h3>
                </div>

                <ul className="skill-rows">
                  {category.items.map((item) => (
                    <li className="skill-row" key={item.name}>
                      <span className="skill-name">{item.name}</span>
                      <span className="skill-note">{item.note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-head" data-reveal>
            <span className="section-index tabular">04</span>
            <div className="section-head-copy">
              <p className="section-kicker">Experience & community</p>
              <h2>Campus leadership, operations, and hackathon teamwork</h2>
            </div>
          </div>

          <div className="experience-stack" data-reveal>
            <GRISection onOpenLightbox={openLightbox} />
            <SIHSection onOpenLightbox={openLightbox} />
          </div>
        </section>

        <section className="section-wrap section-block" id="activities">
          <div className="section-head" data-reveal>
            <span className="section-index tabular">05</span>
            <div className="section-head-copy">
              <p className="section-kicker">Achievements & activities</p>
              <h2>Industry events, certificates, and continuous learning</h2>
            </div>
          </div>

          <article className="altera-panel" data-reveal>
            <div className="altera-copy">
              <div className="experience-meta-row">
                <span className="mono-label">Industry event · {alteraEvent.location}</span>
                <span className="mono-muted tabular">{alteraEvent.date}</span>
              </div>
              <h3>{alteraEvent.title}</h3>
              <p>{alteraEvent.summary}</p>
              <div className="tag-list">
                {alteraEvent.tags.map((tag) => (
                  <span className="tag-chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="altera-gallery" aria-label="Altera Innovators Day event photos">
              {alteraEvent.photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  className={index === 0 ? 'altera-thumb is-lead' : 'altera-thumb'}
                  onClick={() => openLightbox(alteraEvent.photos, index)}
                  aria-label={`Inspect ${photo.title}`}
                >
                  <img src={photo.src} alt={photo.title} loading="lazy" />
                  <span className="altera-thumb-bar">
                    <span className="tabular">0{index + 1}</span>
                    <span>{photo.meta}</span>
                    <MaximizeIcon />
                  </span>
                </button>
              ))}
            </div>
          </article>

          <div className="credentials-grid" data-reveal>
            <div className="credential-docs">
              <div className="panel-header">
                <h3>Verified credentials</h3>
                <span className="mono-muted">Click to inspect</span>
              </div>

              <div className="doc-card-list">
                {verifiedDocuments.map((doc, index) => (
                  <button
                    key={doc.src}
                    type="button"
                    className="doc-card"
                    onClick={() => openLightbox(verifiedDocuments, index)}
                  >
                    <img src={doc.src} alt={doc.title} loading="lazy" />
                    <div className="doc-card-copy">
                      <span className="mono-muted">{doc.meta}</span>
                      <strong>{doc.title}</strong>
                    </div>
                    <MaximizeIcon />
                  </button>
                ))}
              </div>

              <div className="resume-callout">
                <div>
                  <strong>Full academic resume</strong>
                  <p>Includes coursework, projects, and verified certifications.</p>
                </div>
                <div className="resume-callout-actions">
                  <a
                    className="button button-secondary button-sm"
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FileTextIcon />
                    <span>View PDF</span>
                  </a>
                  <a
                    className="button button-secondary button-sm"
                    href={profile.resumeUrl}
                    download="Abhishek-Kumar-Resume.pdf"
                  >
                    <DownloadIcon />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="certifications-panel">
              <div className="panel-header">
                <h3>Completed coursework & certifications</h3>
                <span className="mono-muted tabular">{certifications.length} listed</span>
              </div>

              <ul className="cert-table">
                {certifications.map((cert) => (
                  <li className="cert-row" key={cert.title}>
                    <div className="cert-main">
                      <span className="cert-title">{cert.title}</span>
                      <span className="cert-issuer">{cert.issuer}</span>
                    </div>
                    <span className="mono-muted tabular">{cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block contact-section" id="contact">
          <div className="section-head" data-reveal>
            <span className="section-index tabular">06</span>
            <div className="section-head-copy">
              <p className="section-kicker">Contact</p>
              <h2>Open to software, AI/ML, and hackathon collaborations</h2>
            </div>
          </div>

          <div className="contact-layout" data-reveal>
            <div className="contact-channels">
              <p className="contact-intro">
                If you would like to collaborate on a project, discuss an internship or engineering
                opportunity, or connect about developer communities in Bengaluru, reach out directly.
              </p>

              <div className="channel-list">
                <div className="channel-item">
                  <div className="channel-copy">
                    <span className="mono-muted">Email</span>
                    <a href={`mailto:${profile.email}`} className="channel-value">
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="button button-secondary button-sm"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <CheckIcon /> : <CopyIcon />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a
                  className="channel-item channel-link-row"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="channel-copy">
                    <span className="mono-muted">GitHub</span>
                    <span className="channel-value">github.com/Abh1ck</span>
                  </div>
                  <ArrowUpRightIcon />
                </a>

                <a
                  className="channel-item channel-link-row"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="channel-copy">
                    <span className="mono-muted">LinkedIn</span>
                    <span className="channel-value">linkedin.com/in/abhishek-kumar-b67742380</span>
                  </div>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-row-split">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows="5" required />
              </div>

              <div className="form-actions">
                <button className="button button-primary" type="submit">
                  <MailIcon />
                  <span>Compose in Gmail</span>
                </button>
                <a className="inline-link" href={`mailto:${profile.email}`}>
                  <span>Or open default mail app</span>
                  <ArrowUpRightIcon />
                </a>
              </div>

              {formStatus.text && (
                <p
                  role="status"
                  className={
                    formStatus.type === 'error' ? 'form-status is-error' : 'form-status is-success'
                  }
                >
                  {formStatus.text}{' '}
                  {formStatus.mailto && (
                    <a className="inline-link" href={formStatus.mailto}>
                      Open mail client
                    </a>
                  )}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <div className="footer-left">
          <span className="brand-name">{profile.name}</span>
          <span className="mono-muted">
            © {CURRENT_YEAR} · {profile.location}
          </span>
        </div>

        <a className="inline-link" href="#home">
          <span>Back to top</span>
          <ArrowUpIcon />
        </a>
      </footer>

      <Lightbox
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={closeLightbox}
        onSelect={selectLightboxIndex}
      />
      <ChatWidget />
      <button onClick={() => window.dispatchEvent(new Event('vyro:open'))}>Ask VYRO</button>
    </div>
    
  )
}

export default App
