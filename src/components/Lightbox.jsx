import { useEffect } from 'react'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons'

export default function Lightbox({ items, currentIndex, onClose, onSelect }) {
  const isOpen = currentIndex !== null && items && items[currentIndex]

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onSelect((currentIndex + 1) % items.length)
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onSelect((currentIndex - 1 + items.length) % items.length)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, currentIndex, items, onClose, onSelect])

  if (!isOpen) return null

  const item = items[currentIndex]
  const hasMultiple = items.length > 1

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox-header">
          <div className="lightbox-meta">
            <span className="mono-label tabular">
              {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            {item.meta && <span className="mono-muted">{item.meta}</span>}
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close image viewer"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="lightbox-media">
          <img src={item.src} alt={item.title} />
        </div>

        <div className="lightbox-footer">
          <div className="lightbox-caption">
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
          </div>

          {hasMultiple && (
            <div className="lightbox-nav">
              <button
                type="button"
                className="icon-button"
                onClick={() => onSelect((currentIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
              >
                <ArrowLeftIcon />
              </button>
              <button
                type="button"
                className="icon-button"
                onClick={() => onSelect((currentIndex + 1) % items.length)}
                aria-label="Next image"
              >
                <ArrowRightIcon />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
