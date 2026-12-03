import { sihData } from '../data/portfolioData'
import { ArrowUpRightIcon } from './Icons'
import MediaShowcase from './MediaShowcase'
import './SIHSection.css'

export default function SIHSection({ onOpenLightbox }) {
  return (
    <article className="experience-block sih-block" id="sih">
      <div className="experience-header">
        <div className="experience-heading-col">
          <div className="experience-meta-row">
            <span className="mono-label">02 · Hackathon & teamwork</span>
            <span className="mono-muted tabular">{sihData.date}</span>
          </div>
          <h3>{sihData.title}</h3>
          <p className="experience-org">{sihData.subtitle}</p>

          <div className="experience-actions">
            <a
              className="inline-action"
              href={sihData.linkedInPost}
              target="_blank"
              rel="noreferrer"
            >
              <span>Read SIH post on LinkedIn</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        <div className="experience-copy-col">
          <p>{sihData.summary}</p>
          <ul className="structured-list">
            {sihData.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <MediaShowcase
        label="SIH 2026 certificate and team photos"
        slides={sihData.media}
        onOpenLightbox={onOpenLightbox}
      />
    </article>
  )
}
