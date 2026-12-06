import { useEffect, useRef, useState } from 'react'
import './ChatWidget.css'

const SUGGESTIONS = ['What projects has Abhishek built?', 'What are his skills?', 'How can I contact him?']

// Turns [text](url), bare URLs, emails and **bold** in a reply into real links/bold text.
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
      parts.push(
        safe ? <a key={i++} href={url} target="_blank" rel="noopener noreferrer">{label}</a> : label,
      )
    }
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Abhishek's portfolio assistant. Ask me about his projects, skills, experience or certifications." },
  ])
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  async function send(text) {
    const content = text.trim()
    if (!content || loading) return
    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      // Skip the greeting (first message) so the API sees a user-first conversation.
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(1) }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Request failed')
      setMessages([...next, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages([...next, { role: 'assistant', content: 'Sorry, something went wrong. Please try again, or email him directly.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button className="chat-fab" onClick={() => setOpen(!open)} aria-label={open ? 'Close assistant' : 'Open assistant'}>
        {open ? '×' : 'Ask AI'}
      </button>
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Portfolio assistant">
          <div className="chat-head">Portfolio assistant</div>
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>{m.role === 'assistant' ? renderText(m.content) : m.content}</div>
            ))}
            {loading && <div className="chat-msg assistant">Thinking…</div>}
            {messages.length === 1 && (
              <div className="chat-suggest">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>
          <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(input) }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about Abhishek…" maxLength={300} />
            <button type="submit" disabled={loading || !input.trim()}>Send</button>
          </form>
        </div>
      )}
    </>
  )
}
