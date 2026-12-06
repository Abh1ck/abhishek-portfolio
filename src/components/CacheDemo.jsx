import { useMemo, useState } from 'react'

const POLICIES = ['FIFO', 'LRU', 'LFU']

export function simulate(policy, cap, refs) {
  let cache = []
  const freq = new Map()
  const steps = []
  for (const r of refs) {
    const hit = cache.includes(r)
    let evicted = null
    if (hit) {
      if (policy === 'LRU') {
        cache = cache.filter((x) => x !== r)
        cache.push(r)
      }
      freq.set(r, (freq.get(r) || 0) + 1)
    } else {
      if (cache.length >= cap) {
        const victim =
          policy === 'LFU'
            ? cache.reduce((a, b) => (freq.get(b) < freq.get(a) ? b : a))
            : cache[0]
        cache = cache.filter((x) => x !== victim)
        freq.delete(victim)
        evicted = victim
      }
      cache.push(r)
      freq.set(r, 1)
    }
    steps.push({ ref: r, hit, cache: [...cache], evicted })
  }
  return steps
}

export default function CacheDemo() {
  const [policy, setPolicy] = useState('LRU')
  const [cap, setCap] = useState(3)
  const [text, setText] = useState('7 0 1 2 0 3 0 4 2 3 0 3 2')

  const refs = useMemo(
    () => text.split(/[\s,]+/).filter((x) => /^\d+$/.test(x)).slice(0, 20).map(Number),
    [text],
  )
  const results = useMemo(
    () => POLICIES.map((p) => {
      const steps = simulate(p, cap, refs)
      const hits = steps.filter((s) => s.hit).length
      return { p, steps, hits, rate: refs.length ? Math.round((hits / refs.length) * 100) : 0 }
    }),
    [cap, refs],
  )
  const current = results.find((r) => r.p === policy)

  return (
    <div className="vy-demo">
      <div className="vy-demo-title">Cache replacement playground</div>
      <div className="vy-demo-row">
        {POLICIES.map((p) => (
          <button key={p} className={p === policy ? 'on' : ''} onClick={() => setPolicy(p)}>{p}</button>
        ))}
        <span className="vy-demo-gap" />
        <span className="vy-demo-label">Slots</span>
        {[2, 3, 4, 5].map((n) => (
          <button key={n} className={n === cap ? 'on' : ''} onClick={() => setCap(n)}>{n}</button>
        ))}
      </div>
      <input
        className="vy-demo-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Page request sequence"
        placeholder="e.g. 7 0 1 2 0 3"
      />
      <div className="vy-demo-scroll">
        <table>
          <tbody>
            <tr>
              {current.steps.map((s, i) => (
                <td key={i} className={s.hit ? 'hit' : 'miss'}>{s.ref}</td>
              ))}
            </tr>
            {Array.from({ length: cap }).map((_, row) => (
              <tr key={row}>
                {current.steps.map((s, i) => (
                  <td key={i} className="slot">{s.cache[row] ?? ''}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="vy-demo-legend"><span className="hit">hit</span><span className="miss">miss</span> · requests across the top, cache slots below</div>
      <div className="vy-demo-bars">
        {results.map((r) => (
          <div key={r.p} className="vy-bar">
            <span>{r.p}</span>
            <div className="track"><div className="fill" style={{ width: r.rate + '%' }} /></div>
            <span>{r.rate}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
