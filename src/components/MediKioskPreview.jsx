import { useState } from 'react'
import { MaximizeIcon } from './Icons'

export default function MediKioskPreview({ screens, onOpenLightbox }) {
  const [activeScreen, setActiveScreen] = useState(0)
  const current = screens[activeScreen]

  const lightboxItems = screens.map((screen) => ({
    src: screen.src,
    title: screen.title,
    meta: `MediKiosk · ${screen.label}`,
    description: screen.caption,
  }))

  return (
    <div className="medikiosk-widget" aria-label="MediKiosk interface screenshots">
      <div className="medikiosk-toolbar">
        <span className="mono-label">Interface screens</span>
        <div className="cachex-policy-switch" role="tablist" aria-label="Select MediKiosk screen">
          {screens.map((screen, index) => (
            <button
              key={screen.src}
              type="button"
              role="tab"
              aria-selected={index === activeScreen}
              className={index === activeScreen ? 'policy-tab is-active' : 'policy-tab'}
              onClick={() => setActiveScreen(index)}
            >
              {screen.label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="medikiosk-frame"
        onClick={() => onOpenLightbox(lightboxItems, activeScreen)}
        aria-label={`Inspect ${current.title}`}
      >
        <img src={current.src} alt={current.title} loading="lazy" />
        <span className="media-expand-badge" aria-hidden="true">
          <MaximizeIcon />
          <span>View full</span>
        </span>
      </button>

      <div className="medikiosk-caption">
        <span className="mono-muted tabular">
          0{activeScreen + 1} / 0{screens.length}
        </span>
        <p>{current.caption}</p>
      </div>
    </div>
  )
}
