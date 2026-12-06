import { useCallback, useEffect, useRef, useState } from 'react'
import './ChatWidget.css'
import CacheDemo from './CacheDemo'
import { parseReply, speakable } from './vyroParse'
import VyroBot from './VyroBot'
import { BriefcaseIcon, CloseIcon, CollapseIcon, ExpandIcon, MicIcon, SendIcon, SparkIcon, SpeakerIcon, StopIcon, TargetIcon } from './VyroIcons'
import { featuredProjects, secondaryProjects } from '../data/portfolioData'

const NAME = 'VYRO'
const GREETING = "Hey, I'm VYRO, Abhishek's portfolio guide. Ask me about his projects, skills or experience, or let me show you around."
const STARTERS = ['What projects has he built?', 'What are his skills?', 'Explain LRU vs LFU']
const SECTIONS = { about: 'About', projects: 'Projects', skills: 'Skills', experience: 'Experience', activities: 'Activities', contact: 'Contact' }
const DOCS = {
  resume: { label: 'Resume (PDF)', href: '/images/resume.pdf' },
  'sih-certificate': { label: 'Smart India Hackathon certificate', href: '/images/sih/sih-certificate.jpg', img: true },
  'gri-letter': { label: 'GRI Operations Co-Lead letter', href: '/images/certi.png', img: true },
}
const PROJECTS = Object.fromEntries([...featuredProjects, ...secondaryProjects].map((p) => [p.id, p]))
const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null

// Turns [text](url), bare URLs, emails and **bold** in a reply into links / bold text.
function renderText(text) {
  const parts = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)]*[^\s).,])|([\w.+-]+@[\w-]+\.[\w.]*\w)|\*\*([^*]+)\*\*/g
  let last = 0
  let m
  let i = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    if (m[5]) {
      parts.push(<strong key={i++}>{m[5]}</strong>)
    } else {
      const label = m[1] || m[3] || m[4]
      const url = m[2] || m[3] || (m[4] ? 'mailto:' + m[4] : '')
      const safe = /^(https?:\/\/|\/|mailto:)/.test(url)
      parts.push(safe ? <a key={i++} href={url} target="_blank" rel="noopener noreferrer">{label}</a> : label)
    }
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function ProjectCard({ id }) {
  const p = PROJECTS[id]
  if (!p) return null
  return (
    <div className="vy-card">
      <div className="vy-card-title">{p.title}</div>
      <div className="vy-card-domain">{p.domain}</div>
      <div className="vy-tags">{(p.tags || []).slice(0, 4).map((t) => <span key={t}>{t}</span>)}</div>
      <div className="vy-card-links">
        {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
        {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
        {!p.demoUrl && !p.repoUrl && p.status && <span className="vy-status">{p.status}</span>}
      </div>
    </div>
  )
}

function DocCard({ id }) {
  const d = DOCS[id]
  if (!d) return null
  return (
    <a className="vy-card vy-doc" href={d.href} target="_blank" rel="noopener noreferrer">
      {d.img && <img src={d.href} alt={d.label} loading="lazy" />}
      <span>{d.label} ↗</span>
    </a>
  )
}

const TEASERS = [
  { text: 'Psst... want to watch LRU beat FIFO live? I can run it right here.', ask: 'Explain LRU vs LFU' },
  { text: "I'm VYRO. Paste a job description and I'll tell you honestly if Abhishek fits.", fit: true },
  { text: 'Recruiter? I can give you his 30-second pitch.', recruiter: true },
  { text: 'Ask me how his CacheX project decides what to evict.', ask: "How does CacheX's adaptive strategy work?" },
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [full, setFull] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [speakingId, setSpeakingId] = useState(null)
  const [listening, setListening] = useState(false)
  const [fitOpen, setFitOpen] = useState(false)
  const [jd, setJd] = useState('')
  const [teaser, setTeaser] = useState(null)
  const [messages, setMessages] = useState([{ role: 'assistant', content: GREETING }])
  const endRef = useRef(null)
  const recRef = useRef(null)
  const sendRef = useRef(null)
  const speakIdRef = useRef(null)
  const launcherRef = useRef(null)
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, open, fitOpen, full])

  // Let any button on the site open VYRO:  window.dispatchEvent(new Event('vyro:open'))
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('vyro:open', onOpen)
    return () => window.removeEventListener('vyro:open', onOpen)
  }, [])

  // Esc leaves fullscreen first, then closes the chat.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (full) setFull(false)
      else if (open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [full, open])

  // Eyes follow the cursor.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = launcherRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const d = Math.hypot(dx, dy) || 1
        const k = Math.min(1, d / 300)
        el.style.setProperty('--ex', ((dx / d) * 3.2 * k).toFixed(2) + 'px')
        el.style.setProperty('--ey', ((dy / d) * 2.4 * k).toFixed(2) + 'px')
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])

  // Pop-up message shortly after someone lands on the site (once per visit).
  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem('vyro-teaser') === '1' } catch { /* storage blocked */ }
    if (seen) return undefined
    const show = setTimeout(() => {
      setTeaser(TEASERS[Math.floor(Math.random() * TEASERS.length)])
      try { sessionStorage.setItem('vyro-teaser', '1') } catch { /* ignore */ }
    }, 2500)
    const hide = setTimeout(() => setTeaser(null), 14500)
    return () => { clearTimeout(show); clearTimeout(hide) }
  }, [])

  const stopSpeaking = useCallback(() => {
    speakIdRef.current = null
    setSpeakingId(null)
    window.speechSynthesis?.cancel()
  }, [])

  useEffect(() => { if (!open) stopSpeaking() }, [open, stopSpeaking])

  // Idea: speaker button under each reply reads that reply aloud (tap again to stop).
  function toggleSpeak(id, text) {
    if (!canSpeak) return
    if (speakIdRef.current === id) { stopSpeaking(); return }
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(speakable(text))
    u.lang = 'en-IN'
    u.rate = 1.03
    const done = () => { if (speakIdRef.current === id) { speakIdRef.current = null; setSpeakingId(null) } }
    u.onend = done
    u.onerror = done
    speakIdRef.current = id
    setSpeakingId(id)
    window.speechSynthesis.speak(u)
  }

  // `shown` = what the visitor sees as their bubble, `content` = what is sent to the AI.
  async function send(content, shown) {
    const clean = content.trim()
    if (!clean || loading) return
    const base = [...messages, { role: 'user', content: clean, shown }]
    setMessages(base)
    setInput('')
    setLoading(true)
    stopSpeaking()
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Skip the greeting so the API sees a user-first conversation. Strip action tags from history.
        body: JSON.stringify({
          messages: base.slice(1).map((m) => ({
            role: m.role,
            content: m.role === 'assistant' ? parseReply(m.content).text : m.content,
          })),
        }),
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Request failed')
      }
      let acc = ''
      if (res.body?.getReader) {
        const reader = res.body.getReader()
        const dec = new TextDecoder()
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          acc += dec.decode(value, { stream: true })
          setMessages([...base, { role: 'assistant', content: acc }])
        }
      } else {
        acc = await res.text()
        setMessages([...base, { role: 'assistant', content: acc }])
      }
      // VYRO drives the page.
      const target = parseReply(acc).gotos.find((g) => SECTIONS[g])
      if (target) {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        if (full || window.innerWidth < 640) { setFull(false); setOpen(false) }
      }
    } catch {
      setMessages([...base, { role: 'assistant', content: 'Sorry, something went wrong. Please try again, or email him directly.' }])
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { sendRef.current = send })

  function recruiterMode() {
    send('[RECRUITER MODE] I am a recruiter. Give me a 30-second pitch on Abhishek, his best two projects, and how to contact him.', "I'm a recruiter")
  }

  function jobFit() {
    const text = jd.trim()
    if (text.length < 30) return
    setFitOpen(false)
    setJd('')
    send('[JOB FIT] Is Abhishek a good fit for this role? Job description:\n' + text, 'Check job fit: ' + text.slice(0, 80) + (text.length > 80 ? '…' : ''))
  }

  function openFromTeaser() {
    const t = teaser
    setTeaser(null)
    setOpen(true)
    if (t?.fit) setFitOpen(true)
    else if (t?.recruiter) setTimeout(() => sendRef.current?.('[RECRUITER MODE] I am a recruiter. Give me a 30-second pitch on Abhishek, his best two projects, and how to contact him.', "I'm a recruiter"), 150)
    else if (t?.ask) setTimeout(() => sendRef.current?.(t.ask), 150)
  }

  // Voice input: what you say appears live in the text box, then it is sent.
  function toggleMic() {
    if (!SR) return
    if (listening) { recRef.current?.stop(); return }
    stopSpeaking()
    const rec = new SR()
    rec.lang = 'en-IN'
    rec.interimResults = true
    rec.continuous = false
    let latest = ''
    rec.onresult = (e) => {
      let t = ''
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript
      latest = t
      setInput(t)
    }
    rec.onend = () => {
      setListening(false)
      const q = latest.trim()
      if (q) setTimeout(() => sendRef.current?.(q), 400)
    }
    rec.onerror = () => setListening(false)
    recRef.current = rec
    setListening(true)
    setInput('')
    rec.start()
  }

  const lastIdx = messages.length - 1
  const showLauncher = !(open && full)

  return (
    <>
      {showLauncher && (
        <div className="vy-launch-wrap">
          {teaser && !open && (
            <div className="vy-teaser" role="status">
              <button className="vy-teaser-text" onClick={openFromTeaser}>{teaser.text}</button>
              <button className="vy-teaser-x" onClick={() => setTeaser(null)} aria-label="Dismiss"><CloseIcon width={14} height={14} /></button>
            </div>
          )}
          <button
            ref={launcherRef}
            className={`vy-launcher ${teaser && !open ? 'hop' : ''} ${open ? 'is-open' : ''}`}
            onClick={() => { setOpen(!open); setTeaser(null) }}
            aria-label={open ? `Close ${NAME}` : `Open ${NAME}, the AI guide`}
          >
            <VyroBot size={84} />
            {open && <span className="vy-launcher-x"><CloseIcon width={14} height={14} /></span>}
            {!open && <span className="vy-ping" />}
          </button>
        </div>
      )}

      {open && (
        <div className={`chat-panel ${full ? 'full' : ''}`} role="dialog" aria-label={`${NAME} assistant`}>
          <div className="chat-head">
            <span className="vy-head-avatar"><VyroBot size={38} float={false} /></span>
            <div className="vy-head-text">
              <div className="vy-name">{NAME}</div>
              <div className="vy-sub"><span className="vy-online" />AI guide to Abhishek's portfolio</div>
            </div>
            <button className="vy-icon vy-expand" onClick={() => setFull(!full)} aria-label={full ? 'Exit full screen' : 'Full screen'} title={full ? 'Exit full screen (Esc)' : 'Full screen'}>
              {full ? <CollapseIcon /> : <ExpandIcon />}
            </button>
            <button className="vy-icon" onClick={() => { setOpen(false); setFull(false) }} aria-label="Close"><CloseIcon /></button>
          </div>

          <div className="chat-body">
            {messages.map((m, i) => {
              if (m.role === 'user') return <div key={i} className="chat-msg user">{m.shown ?? m.content}</div>
              const p = parseReply(m.content)
              const isLast = i === lastIdx
              const typing = isLast && loading
              const canRead = canSpeak && p.text && !typing
              return (
                <div key={i} className="vy-reply">
                  {(p.text || typing) && (
                    <div className="vy-row">
                      <span className="vy-avatar"><VyroBot size={30} float={false} /></span>
                      <div className={`chat-msg assistant ${canRead ? 'has-speak' : ''}`}>
                        {p.text ? renderText(p.text) : <span className="vy-typing"><i /><i /><i /></span>}
                        {canRead && (
                          <button className={`vy-speak ${speakingId === i ? 'on' : ''}`} onClick={() => toggleSpeak(i, p.text)} aria-label={speakingId === i ? 'Stop reading' : 'Read this aloud'} title={speakingId === i ? 'Stop' : 'Read aloud'}>
                            {speakingId === i ? <StopIcon width={14} height={14} /> : <SpeakerIcon width={15} height={15} />}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  <div className="vy-extras">
                    {p.projects.map((id) => <ProjectCard key={id} id={id} />)}
                    {p.opens.filter((d) => DOCS[d]).map((d) => <DocCard key={d} id={d} />)}
                    {p.demo && !typing && <CacheDemo />}
                    {p.gotos.filter((g) => SECTIONS[g]).slice(0, 1).map((g) => (
                      <button key={g} className="vy-goto" onClick={() => { document.getElementById(g)?.scrollIntoView({ behavior: 'smooth' }); if (full) setFull(false) }}>
                        Jump to {SECTIONS[g]} ↗
                      </button>
                    ))}
                    {isLast && !loading && p.chips.length > 0 && (
                      <div className="chat-suggest">
                        {p.chips.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}

            {messages.length === 1 && (
              <div className="vy-start">
                <div className="vy-start-main">
                  <button className="vy-tile" onClick={recruiterMode}>
                    <BriefcaseIcon /><strong>I'm a recruiter</strong><span>30-second pitch</span>
                  </button>
                  <button className="vy-tile" onClick={() => setFitOpen(true)}>
                    <TargetIcon /><strong>Check job fit</strong><span>Paste a job description</span>
                  </button>
                </div>
                <div className="chat-suggest">
                  {STARTERS.map((s) => <button key={s} onClick={() => send(s)}><SparkIcon width={13} height={13} />{s}</button>)}
                </div>
              </div>
            )}

            {fitOpen && (
              <div className="vy-fit">
                <div>Paste a job description and VYRO will give an honest match, including gaps.</div>
                <textarea value={jd} onChange={(e) => setJd(e.target.value)} rows={5} maxLength={2500} placeholder="Paste the job description here…" />
                <div className="vy-fit-actions">
                  <button onClick={() => setFitOpen(false)}>Cancel</button>
                  <button className="vy-primary" onClick={jobFit} disabled={jd.trim().length < 30}>Check fit</button>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(input) }}>
            <div className={`vy-field ${listening ? 'listening' : ''}`}>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={listening ? 'Listening… speak now' : `Ask ${NAME} anything…`} maxLength={300} aria-label="Your message" />
              {SR && (
                <button type="button" className={`vy-mic ${listening ? 'on' : ''}`} onClick={toggleMic} aria-label={listening ? 'Stop listening' : 'Speak your question'} title={listening ? 'Stop' : 'Speak'}>
                  <MicIcon />
                </button>
              )}
            </div>
            <button type="submit" className="vy-send" disabled={loading || !input.trim()} aria-label="Send"><SendIcon /></button>
          </form>
          <div className="vy-note">AI can make mistakes. Questions may be logged anonymously to improve this site.</div>
        </div>
      )}
    </>
  )
}
