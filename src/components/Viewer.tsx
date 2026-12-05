import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { Work } from '../content'
import { useLang } from '../i18n'
import { pauseSmooth, resumeSmooth } from '../smooth'

interface Props {
  work: Work | null
  origin: HTMLElement | null
  onClosed: () => void
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Transformación que lleva el rectángulo `to` a ocupar `from` (para animar desde el marco). */
function invert(from: DOMRect, to: DOMRect) {
  return {
    x: from.left - to.left,
    y: from.top - to.top,
    scaleX: from.width / to.width,
    scaleY: from.height / to.height,
  }
}

/**
 * Visor de obra: la captura se amplía desde su propio marco mientras la sala se oscurece.
 * Esc, el botón o un clic fuera de la obra la devuelven a su marco.
 */
export function Viewer({ work, origin, onClosed }: Props) {
  const { lang, t } = useLang()
  const root = useRef<HTMLDivElement>(null)
  const piece = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)
  const [missing, setMissing] = useState(false)
  const [missingMobile, setMissingMobile] = useState(false)

  useLayoutEffect(() => {
    if (!work || !root.current || !piece.current) return
    closing.current = false
    setMissing(false)
    setMissingMobile(false)
    const html = document.documentElement
    const scrollbar = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    pauseSmooth()
    html.style.paddingRight = `${scrollbar}px`

    const shade = root.current.querySelector('.viewer-shade')
    const rest = root.current.querySelectorAll('.viewer-after')
    const tl = gsap.timeline()
    if (reduced() || !origin) {
      tl.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' })
    } else {
      const from = origin.getBoundingClientRect()
      const to = piece.current.getBoundingClientRect()
      tl.fromTo(shade, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0)
        .fromTo(
          piece.current,
          { ...invert(from, to), transformOrigin: '0 0' },
          { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.5, ease: 'expo.out' },
          0,
        )
        .fromTo(rest, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out', stagger: 0.05 }, 0.22)
    }
    closeBtn.current?.focus({ preventScroll: true })
    return () => {
      tl.kill()
      html.style.overflow = ''
      html.style.paddingRight = ''
      resumeSmooth()
    }
  }, [work, origin])

  const close = useCallback(() => {
    if (!work || closing.current || !root.current || !piece.current) return
    closing.current = true
    const done = () => {
      onClosed()
      origin?.closest('button')?.focus({ preventScroll: true })
    }
    if (reduced() || !origin) {
      gsap.to(root.current, { opacity: 0, duration: 0.15, ease: 'none', onComplete: done })
      return
    }
    const from = origin.getBoundingClientRect()
    const to = piece.current.getBoundingClientRect()
    gsap
      .timeline({ onComplete: done })
      .to(root.current.querySelectorAll('.viewer-after'), { opacity: 0, duration: 0.12, ease: 'none' }, 0)
      .to(piece.current, { ...invert(from, to), transformOrigin: '0 0', duration: 0.32, ease: 'power3.inOut' }, 0)
      .to(root.current.querySelector('.viewer-shade'), { opacity: 0, duration: 0.3, ease: 'power2.inOut' }, 0.04)
  }, [work, origin, onClosed])

  useEffect(() => {
    if (!work) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      }
      if (e.key === 'Tab' && root.current) {
        const f = Array.from(root.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [work, close])

  if (!work) return null

  return (
    <div
      className="viewer"
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('viewer-stage')) close()
      }}
    >
      <div className="viewer-shade" aria-hidden="true" />
      <div className="viewer-stage">
        <div className="viewer-piece" ref={piece}>
          <span className="light light--on" aria-hidden="true" />
          <div className="viewer-canvas">
            {missing ? (
              <span className="canvas-pending">
                <b>{work.title}</b>
                <span>{t.pendingShot}</span>
              </span>
            ) : (
              <img src={work.image} alt={`${work.title}: ${work.medium[lang]}`} width={1440} height={900} onError={() => setMissing(true)} />
            )}
          </div>
        </div>
        <div className="viewer-side">
          {work.imageMobile && !missingMobile && (
            <div className="viewer-phone viewer-after">
              <img
                src={work.imageMobile}
                alt={lang === 'es' ? `${work.title} en celular` : `${work.title} on a phone`}
                width={390}
                height={844}
                onError={() => setMissingMobile(true)}
              />
            </div>
          )}
          <div className="label label--viewer viewer-after">
            <h2 className="label-title" id="viewer-title">
              {work.title}
            </h2>
            <p className="label-medium">{work.medium[lang]}</p>
            <p className="label-text">{work.text[lang]}</p>
            <p className="label-meta">
              {work.published ? work.collection[lang] : <span className="label-flag">{t.unpublished}</span>}
              {!work.published && <span> · {work.collection[lang].split('·')[0].trim()}</span>}
            </p>
            {work.tech && <p className="label-tech">{work.tech}</p>}
            {work.url && (
              <a className="button button--ink" href={work.url} target="_blank" rel="noopener noreferrer">
                {t.visit}
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
      <button type="button" className="viewer-close viewer-after" ref={closeBtn} onClick={close}>
        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
        {t.close}
      </button>
    </div>
  )
}
