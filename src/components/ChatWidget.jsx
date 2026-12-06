import { useCallback, useEffect, useRef, useState } from 'react'
import './ChatWidget.css'
import CacheDemo from './CacheDemo'
import { parseReply, speakable } from './vyroParse'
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

const Icon = {
  mic: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>,
  speaker: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16.5 8.5a5 5 0 0 1 0 7" /></svg>,
  mute: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M17 9l4 6M21 9l-4 6" /></svg>,
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [speakOn, setSpeakOn] = useState(false)
  const [listening, setListening] = useState(false)
  const [fitOpen, setFitOpen] = useState(false)
  const [jd, setJd] = useState('')
  const [messages, setMessages] = useState([{ role: 'assistant', content: GREETING }])
  const endRef = useRef(null)
  const recRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, open, fitOpen])

  // Let any button on the site open VYRO:  window.dispatchEvent(new Event('vyro:open'))
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('vyro:open', onOpen)
    return () => window.removeEventListener('vyro:open', onOpen)
  }, [])

  const stopSpeaking = () => window.speechSynthesis?.cancel()
  useEffect(() => { if (!speakOn) stopSpeaking() }, [speakOn])

  const speak = useCallback((text) => {
    if (!window.speechSynthesis) return
    stopSpeaking()
    const u = new SpeechSynthesisUtterance(speakable(text))
    u.lang = 'en-IN'
    u.rate = 1.03
    window.speechSynthesis.speak(u)
  }, [])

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
      const parsed = parseReply(acc)
      if (speakOn) speak(parsed.text)
      // Idea 6: VYRO drives the page.
      const target = parsed.gotos.find((g) => SECTIONS[g])
      if (target) {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        if (window.innerWidth < 640) setOpen(false)
      }
    } catch {
      setMessages([...base, { role: 'assistant', content: 'Sorry, something went wrong. Please try again, or email him directly.' }])
    } finally {
      setLoading(false)
    }
  }

  function recruiterMode() {
    send(
      '[RECRUITER MODE] I am a recruiter. Give me a 30-second pitch on Abhishek, his best two projects, and how to contact him.',
      "I'm a recruiter",
    )
  }

  function jobFit() {
    const text = jd.trim()
    if (text.length < 30) return
    setFitOpen(false)
    setJd('')
    send('[JOB FIT] Is Abhishek a good fit for this role? Job description:\n' + text, 'Check job fit: ' + text.slice(0, 80) + (text.length > 80 ? '…' : ''))
  }

  // Idea 8: voice input.
  function toggleMic() {
    if (!SR) return
    if (listening) {
      recRef.current?.stop()
      return
    }
    const rec = new SR()
    rec.lang = 'en-IN'
    rec.interimResults = false
    rec.onresult = (e) => send(e.results[0][0].transcript)
    rec.onend = () => setListening(false)
    rec.onerror = () => setListening(false)
    recRef.current = rec
    setListening(true)
    rec.start()
  }

  const lastIdx = messages.length - 1

  return (
    <>
      <button className="chat-fab" onClick={() => setOpen(!open)} aria-label={open ? `Close ${NAME}` : `Open ${NAME}`}>
        {open ? '×' : `Ask ${NAME}`}
      </button>
      {open && (
        <div className="chat-panel" role="dialog" aria-label={`${NAME} assistant`}>
          <div className="chat-head">
            <div>
              <div className="vy-name">{NAME}</div>
              <div className="vy-sub">AI guide to Abhishek's portfolio</div>
            </div>
            <button className={`vy-icon ${speakOn ? 'on' : ''}`} onClick={() => setSpeakOn(!speakOn)} aria-label={speakOn ? 'Turn voice replies off' : 'Turn voice replies on'} title="Voice replies">
              {speakOn ? Icon.speaker : Icon.mute}
            </button>
          </div>

          <div className="chat-body">
            {messages.map((m, i) => {
              if (m.role === 'user') return <div key={i} className="chat-msg user">{m.shown ?? m.content}</div>
              const p = parseReply(m.content)
              const isLast = i === lastIdx
              return (
                <div key={i} className="vy-reply">
                  {(p.text || (isLast && loading)) && <div className="chat-msg assistant">{p.text ? renderText(p.text) : 'Thinking…'}</div>}
                  {p.projects.map((id) => <ProjectCard key={id} id={id} />)}
                  {p.opens.filter((d) => DOCS[d]).map((d) => <DocCard key={d} id={d} />)}
                  {p.demo && !(isLast && loading) && <CacheDemo />}
                  {p.gotos.filter((g) => SECTIONS[g]).slice(0, 1).map((g) => (
                    <button key={g} className="vy-goto" onClick={() => document.getElementById(g)?.scrollIntoView({ behavior: 'smooth' })}>
                      Jump to {SECTIONS[g]} ↗
                    </button>
                  ))}
                  {isLast && !loading && p.chips.length > 0 && (
                    <div className="chat-suggest">
                      {p.chips.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}
                    </div>
                  )}
                </div>
              )
            })}

            {messages.length === 1 && (
              <div className="chat-suggest">
                <button className="vy-primary" onClick={recruiterMode}>I'm a recruiter</button>
                <button className="vy-primary" onClick={() => setFitOpen(true)}>Check job fit</button>
                {STARTERS.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}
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
            {SR && (
              <button type="button" className={`vy-icon ${listening ? 'on' : ''}`} onClick={toggleMic} aria-label={listening ? 'Stop listening' : 'Speak your question'} title="Speak">
                {Icon.mic}
              </button>
            )}
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={listening ? 'Listening…' : `Ask ${NAME} anything…`} maxLength={300} />
            <button type="submit" disabled={loading || !input.trim()}>Send</button>
          </form>
          <div className="vy-note">AI can make mistakes. Questions may be logged anonymously to improve this site.</div>
        </div>
      )}
    </>
  )
}
