// Helpers to read VYRO's replies. The model may end a reply with action tags like
// [[chips: a | b]]  [[project: cachex]]  [[goto: projects]]  [[open: resume]]  [[demo: cache]]
const TAG = /\[\[(chips|project|goto|open|demo):\s*([^\]]*)\]\]/gi

export function parseReply(raw) {
  const out = { text: '', chips: [], projects: [], gotos: [], opens: [], demo: false }
  out.text = raw
    .replace(TAG, (_, kind, val) => {
      const v = val.trim()
      const k = kind.toLowerCase()
      if (k === 'chips') out.chips = v.split('|').map((s) => s.trim()).filter(Boolean).slice(0, 3)
      if (k === 'project' && v) out.projects.push(v.toLowerCase())
      if (k === 'goto' && v) out.gotos.push(v.toLowerCase())
      if (k === 'open' && v) out.opens.push(v.toLowerCase())
      if (k === 'demo') out.demo = true
      return ''
    })
    .replace(/\[\[[^\]]*$/, '') // hide a tag that is still streaming in
    .trim()
  out.projects = [...new Set(out.projects)].slice(0, 2)
  return out
}

// Plain text for the speech engine (no links, bold, or tags).
export function speakable(text) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/[*_`#]/g, '')
}
