import { useId } from 'react'

// A 3D-styled robot mascot drawn in SVG (gradients + highlights give it depth).
// Eyes blink on their own and follow the cursor (CSS vars --ex / --ey set by the launcher).
export default function VyroBot({ size = 64, float = true }) {
  const id = useId().replace(/:/g, '')
  const u = (n) => `vb-${n}-${id}`
  return (
    <svg className={`vy-bot ${float ? 'float' : ''}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id={u('head')} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f4fff9" />
          <stop offset="0.38" stopColor="#a9ddc1" />
          <stop offset="1" stopColor="#2c7653" />
        </linearGradient>
        <radialGradient id={u('shade')} cx="0.34" cy="0.26" r="0.9">
          <stop offset="0.5" stopColor="#031a11" stopOpacity="0" />
          <stop offset="1" stopColor="#031a11" stopOpacity="0.5" />
        </radialGradient>
        <linearGradient id={u('ear')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7fc9a1" />
          <stop offset="1" stopColor="#1d5a3f" />
        </linearGradient>
        <linearGradient id={u('visor')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14281f" />
          <stop offset="1" stopColor="#050e0a" />
        </linearGradient>
        <radialGradient id={u('eye')} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#e6fff1" />
          <stop offset="0.5" stopColor="#6df0ac" />
          <stop offset="1" stopColor="#1fb878" />
        </radialGradient>
        <radialGradient id={u('ant')} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#7dffbd" />
          <stop offset="1" stopColor="#1fb878" />
        </radialGradient>
      </defs>

      <ellipse className="vy-shadow" cx="60" cy="113" rx="27" ry="4.5" fill="#000" opacity="0.45" />
      <g className="vy-body">
        <line x1="60" y1="31" x2="60" y2="18" stroke="#7fbf9d" strokeWidth="3.2" strokeLinecap="round" />
        <circle className="vy-ant" cx="60" cy="13" r="6.5" fill={`url(#${u('ant')})`} />
        <rect x="11" y="53" width="15" height="28" rx="7.5" fill={`url(#${u('ear')})`} />
        <rect x="94" y="53" width="15" height="28" rx="7.5" fill={`url(#${u('ear')})`} />
        <rect x="20" y="30" width="80" height="72" rx="31" fill={`url(#${u('head')})`} />
        <rect x="20" y="30" width="80" height="72" rx="31" fill={`url(#${u('shade')})`} />
        <rect x="20" y="30" width="80" height="72" rx="31" fill="none" stroke="rgba(8,45,28,0.4)" strokeWidth="1.5" />
        <ellipse cx="43" cy="41" rx="19" ry="7.5" fill="#fff" opacity="0.5" transform="rotate(-18 43 41)" />
        <rect x="30" y="49" width="60" height="36" rx="18" fill={`url(#${u('visor')})`} stroke="rgba(125,235,175,0.4)" strokeWidth="1.2" />
        <path d="M38 55 Q48 51 60 51" stroke="#fff" strokeOpacity="0.14" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <g className="vy-eyes">
          <rect className="vy-eye" x="42" y="57" width="11" height="16" rx="5.5" fill={`url(#${u('eye')})`} />
          <rect className="vy-eye" x="67" y="57" width="11" height="16" rx="5.5" fill={`url(#${u('eye')})`} />
        </g>
        <path d="M52 78 Q60 83 68 78" stroke="#6fe0a6" strokeWidth="2.3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}
