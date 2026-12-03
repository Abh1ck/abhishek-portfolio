import { griData } from '../data/portfolioData'
import MediaShowcase from './MediaShowcase'
import './GRISection.css'

export default function GRISection({ onOpenLightbox }) {
  return (
    <article className="experience-block gri-block" id="gri">
      <div className="experience-header">
        <div className="experience-heading-col">
          <div className="experience-meta-row">
            <span className="mono-label">01 · Leadership & operations</span>
            <span className="mono-muted tabular">{griData.period}</span>
          </div>
          <h3>{griData.role}</h3>
          <p className="experience-org">
            {griData.organization} — {griData.institution}
          </p>
        </div>

        <div className="experience-copy-col">
          <p>{griData.summary}</p>
          <ul className="structured-list">
            {griData.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <MediaShowcase
        label="GRI photos and documentation"
        slides={griData.media}
        onOpenLightbox={onOpenLightbox}
      />
    </article>
  )
}
