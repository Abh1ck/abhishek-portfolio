import { useMemo, useState } from 'react'

const SAMPLE_TRACE = ['A1', 'B2', 'C3', 'A1', 'D4', 'B2', 'E5', 'A1', 'B2', 'F6', 'C3', 'A1']
const CAPACITY = 3
const POLICIES = ['FIFO', 'LRU', 'LFU']

function simulateCache(trace, capacity, policy) {
  const slots = []
  const freq = new Map()
  const lastUsed = new Map()
  const insertedAt = new Map()
  const events = []
  let hits = 0

  trace.forEach((addr, step) => {
    const isHit = slots.includes(addr)
    freq.set(addr, (freq.get(addr) || 0) + 1)
    lastUsed.set(addr, step)

    if (isHit) {
      hits += 1
      events.push({ step: step + 1, addr, hit: true, evicted: null })
      return
    }

    let evicted = null
    if (slots.length >= capacity) {
      let victimIndex = 0
      if (policy === 'FIFO') {
        victimIndex = slots.reduce(
          (bestIdx, key, idx) =>
            insertedAt.get(key) < insertedAt.get(slots[bestIdx]) ? idx : bestIdx,
          0,
        )
      } else if (policy === 'LRU') {
        victimIndex = slots.reduce(
          (bestIdx, key, idx) =>
            lastUsed.get(key) < lastUsed.get(slots[bestIdx]) ? idx : bestIdx,
          0,
        )
      } else if (policy === 'LFU') {
        victimIndex = slots.reduce((bestIdx, key, idx) => {
          const bestKey = slots[bestIdx]
          const fDiff = freq.get(key) - freq.get(bestKey)
          if (fDiff !== 0) return fDiff < 0 ? idx : bestIdx
          return lastUsed.get(key) < lastUsed.get(bestKey) ? idx : bestIdx
        }, 0)
      }

      evicted = slots[victimIndex]
      slots.splice(victimIndex, 1)
    }

    slots.push(addr)
    insertedAt.set(addr, step)
    events.push({ step: step + 1, addr, hit: false, evicted })
  })

  const misses = trace.length - hits
  const hitRate = Math.round((hits / trace.length) * 100)

  return { slots, hits, misses, hitRate, events, freq, lastUsed }
}

export default function CacheXPreview() {
  const [policy, setPolicy] = useState('LRU')

  const result = useMemo(
    () => simulateCache(SAMPLE_TRACE, CAPACITY, policy),
    [policy],
  )

  return (
    <div className="cachex-widget" aria-label="Interactive CacheX replacement simulator preview">
      <div className="cachex-toolbar">
        <div className="cachex-title-group">
          <span className="mono-label">Sample trace · {SAMPLE_TRACE.length} accesses</span>
          <span className="mono-muted">3-slot associative cache</span>
        </div>

        <div className="cachex-policy-switch" role="tablist" aria-label="Replacement policy">
          {POLICIES.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={policy === name}
              className={policy === name ? 'policy-tab is-active' : 'policy-tab'}
              onClick={() => setPolicy(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="cachex-metrics">
        <div className="cachex-metric">
          <span className="mono-muted">Hit rate</span>
          <strong className="tabular accent-value">{result.hitRate}%</strong>
        </div>
        <div className="cachex-metric">
          <span className="mono-muted">Hits</span>
          <strong className="tabular">{result.hits}</strong>
        </div>
        <div className="cachex-metric">
          <span className="mono-muted">Misses</span>
          <strong className="tabular">{result.misses}</strong>
        </div>
      </div>

      <div className="cachex-slots-block">
        <div className="cachex-block-head">
          <span className="mono-muted">Resident lines ({policy})</span>
          <span className="mono-muted">Freq · Last step</span>
        </div>
        <div className="cachex-slots-grid">
          {result.slots.map((addr, idx) => (
            <div className="cachex-slot" key={`${policy}-${addr}`}>
              <span className="mono-muted">Slot 0{idx + 1}</span>
              <strong className="tabular">0x{addr}</strong>
              <span className="mono-muted tabular">
                {result.freq.get(addr)}× · t{result.lastUsed.get(addr) + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="cachex-trace-block">
        <span className="mono-muted">Access sequence</span>
        <div className="cachex-trace-strip">
          {result.events.map((ev) => (
            <div
              key={ev.step}
              className={ev.hit ? 'trace-cell is-hit' : 'trace-cell is-miss'}
              title={`Step ${ev.step}: 0x${ev.addr} (${ev.hit ? 'Hit' : 'Miss'})`}
            >
              <span className="trace-addr tabular">{ev.addr}</span>
              <span className="trace-state">{ev.hit ? 'H' : 'M'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
