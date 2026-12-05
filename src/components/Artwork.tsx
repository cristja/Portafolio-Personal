import { useState } from 'react'
import type { Work } from '../content'
import { useLang } from '../i18n'

interface FrameProps {
  work: Work
  size?: 'grand' | 'mid' | 'small'
  onOpen: (work: Work, from: HTMLElement) => void
  eager?: boolean
}

/** Obra colgada: captura en marco negro, con su luz de foco. Abre el visor. */
export function Artwork({ work, size = 'mid', onOpen, eager }: FrameProps) {
  const { t } = useLang()
  const [missing, setMissing] = useState(false)

  return (
    <div className={`work work--${size}`} data-work={work.id}>
      <span className="light" aria-hidden="true" />
      <button
        type="button"
        className="frame"
        aria-label={t.openWork(work.title)}
        aria-haspopup="dialog"
        onClick={(e) => onOpen(work, e.currentTarget.querySelector('.canvas') as HTMLElement)}
      >
        <span className="canvas">
          {missing ? (
            <span className="canvas-pending">
              <b>{work.title}</b>
              <span>{t.pendingShot}</span>
            </span>
          ) : (
            <img
              src={work.image}
              alt=""
              width={1440}
              height={900}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setMissing(true)}
            />
          )}
        </span>
      </button>
    </div>
  )
}

/** Ficha de sala: datos reales de la obra. */
export function Label({ work, compact, short }: { work: Work; compact?: boolean; short?: boolean }) {
  const { lang, t } = useLang()
  return (
    <div className={`label ${compact ? 'label--compact' : ''}`}>
      <p className="label-title">{work.title}</p>
      <p className="label-medium">{work.medium[lang]}</p>
      {!compact && !short && <p className="label-text">{work.text[lang]}</p>}
      <p className="label-meta">
        {work.published ? work.collection[lang] : <span className="label-flag">{t.unpublished}</span>}
        {!work.published && <span> · {work.collection[lang].split('·')[0].trim()}</span>}
      </p>
      {work.tech && !compact && (
        <ul className="label-chips">
          {work.tech.split(' · ').map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )}
      {work.url && (
        <a className="label-link" href={work.url} target="_blank" rel="noopener noreferrer">
          {work.urlLabel}
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
          <span className="sr-only"> ({t.visit})</span>
        </a>
      )}
    </div>
  )
}
