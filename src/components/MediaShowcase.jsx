import { useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon, MaximizeIcon } from './Icons'

export default function MediaShowcase({ label, slides, onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = slides[activeIndex]

  const goTo = (index) => {
    setActiveIndex((index + slides.length) % slides.length)
  }

  return (
    <div className="media-viewer" aria-label={label}>
      <div className="media-stage">
        <button
          type="button"
          className="media-stage-button"
          onClick={() => onOpenLightbox(slides, activeIndex)}
          aria-label={`Inspect ${current.title}`}
        >
          <img src={current.src} alt={current.title} loading="lazy" />
          <span className="media-expand-badge" aria-hidden="true">
            <MaximizeIcon />
            <span>View full</span>
          </span>
        </button>
      </div>

      <div className="media-sidebar">
        <div className="media-caption-box" aria-live="polite">
          <div className="media-caption-meta">
            <span className="mono-label tabular">
              {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <span className="mono-muted">{current.meta}</span>
          </div>
          <h4>{current.title}</h4>
          <p>{current.description}</p>
        </div>

        <div className="media-thumbs" role="tablist" aria-label={`Select ${label}`}>
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              className={index === activeIndex ? 'media-thumb is-active' : 'media-thumb'}
              onClick={() => goTo(index)}
            >
              <span className="mono-muted tabular">0{index + 1}</span>
              <span className="media-thumb-title">{slide.title}</span>
            </button>
          ))}
        </div>

        <div className="media-controls">
          <button
            type="button"
            className="icon-button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label={`Previous ${label}`}
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label={`Next ${label}`}
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </div>
  )
}
