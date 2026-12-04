import { useCallback, useEffect, useRef, useState } from 'react'
import { contact, works, type Work } from './content'
import { useLang } from './i18n'
import { Artwork, Label } from './components/Artwork'
import { Viewer } from './components/Viewer'
import { Vinyl } from './components/Vinyl'
import { useExhibitionMotion } from './motion'

const byId = (id: string) => works.find((w) => w.id === id)!

function Directory() {
  const { lang, t, setLang } = useLang()
  const rooms = [
    ['#proyectos', t.rooms.projects],
    ['#trayectoria', t.rooms.career],
    ['#oficio', t.rooms.craft],
    ['#contacto', t.rooms.guestbook],
  ] as const
  const [solid, setSolid] = useState(false)
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const ids = ['entrada', 'proyectos', 'trayectoria', 'oficio', 'contacto']
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`directory ${solid ? 'is-solid' : ''}`}>
      <a className="directory-name" href="#entrada">
        Cristian Jaramillo <span className="directory-sub">· {t.exhibition}</span>
      </a>
      <nav aria-label={lang === 'es' ? 'Salas' : 'Rooms'}>
        <ul>
          {rooms.map(([href, name], i) => (
            <li key={href}>
              <a href={href} aria-current={current === href ? 'location' : undefined}>
                {i < 3 && <span className="directory-n">{t.roomLabel(i + 1)} </span>}
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        className="lang"
        lang={lang === 'es' ? 'en' : 'es'}
        aria-label={t.langSwitchLabel}
        onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
      >
        <span aria-hidden="true" className={lang === 'es' ? 'is-on' : ''}>ES</span>
        <span aria-hidden="true" className={lang === 'en' ? 'is-on' : ''}>EN</span>
      </button>
    </header>
  )
}

function Entrance({ onOpen }: { onOpen: (w: Work, el: HTMLElement) => void }) {
  const { t } = useLang()
  return (
    <section className="room wall-cobalt entrance" id="entrada" aria-labelledby="name">
      <div className="entrance-head">
        <Vinyl as="h1" id="name" className="vinyl--name" lines={['Cristian', 'Jaramillo', 'García']} />
        <div className="wall-text entrance-text">
          <p className="entrance-role">{t.role}</p>
          <p className="entrance-intro">{t.intro}</p>
          <dl className="figures">
            {t.figures.map((f) => (
              <div key={f.n}>
                <dt>{f.n}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="entrance-wall">
        <Artwork work={byId('queenbee')} size="grand" onOpen={onOpen} eager />
        <Label work={byId('queenbee')} compact />
        <Artwork work={byId('checkieb')} size="mid" onOpen={onOpen} eager />
        <Artwork work={byId('runner')} size="small" onOpen={onOpen} eager />
      </div>
      <div className="floor">
        <a href="#proyectos" className="floor-room">
          <span className="floor-n">{t.roomLabel(1)} · </span>
          {t.rooms.projects}
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
        <a href={`mailto:${contact.email}`} className="floor-action">
          {t.writeMe}
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </section>
  )
}

function RoomFloor({ href, n, name }: { href: string; n?: number; name: string }) {
  const { t } = useLang()
  return (
    <div className="floor room-floor">
      <a href={href} className="floor-room">
        {n !== undefined && <span className="floor-n">{t.roomLabel(n)} · </span>}
        {name}
        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      </a>
    </div>
  )
}

function ProjectsRoom({ onOpen }: { onOpen: (w: Work, el: HTMLElement) => void }) {
  const { t } = useLang()
  return (
    <section className="room wall-vermilion projects" id="proyectos" aria-labelledby="projects-title">
      <div className="projects-track">
        <div className="projects-intro">
          <Vinyl id="projects-title" lines={[t.projectsTitle]} className="vinyl--room" />
          <p className="wall-text projects-lede">{t.projectsIntro}</p>
          <p className="projects-hint" aria-hidden="true">
            {t.hint}
            <svg className="ico" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </p>
        </div>
        {works.map((w) => (
          <article className={`exhibit ${w.published ? '' : 'exhibit--unreleased'}`} key={w.id} aria-label={w.title}>
            <Artwork work={w} size={w.id === 'vr' ? 'small' : 'mid'} onOpen={onOpen} />
            <Label work={w} />
          </article>
        ))}
      </div>
    </section>
  )
}

function CareerRoom() {
  const { t } = useLang()
  return (
    <section className="room wall-yellow career" id="trayectoria" aria-labelledby="career-title">
      <div className="room-inner">
        <Vinyl id="career-title" lines={[t.careerTitle]} className="vinyl--room" />
        <ol className="timeline">
          {t.career.map((c) => (
            <li key={c.what} className={c.points.length ? 'timeline-main' : ''}>
              <p className="timeline-when">{c.when}</p>
              <div>
                <h3 className="timeline-what">{c.what}</h3>
                <p className="timeline-where">{c.where}</p>
                {c.points.length > 0 && (
                  <ul className="timeline-points">
                    {c.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="career-foot">
          <p className="wall-text">{t.selfTaught}</p>
          <div>
            <h3 className="mini-title">{t.languagesTitle}</h3>
            <dl className="langs">
              {t.languages.map(([l, lvl]) => (
                <div key={l}>
                  <dt>{l}</dt>
                  <dd>{lvl}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="mini-title">{t.howTitle}</h3>
            <ul className="how">
              {t.how.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <RoomFloor href="#oficio" n={3} name={t.rooms.craft} />
    </section>
  )
}

function CraftRoom() {
  const { t } = useLang()
  return (
    <section className="room wall-white craft" id="oficio" aria-labelledby="craft-title">
      <div className="room-inner">
        <Vinyl id="craft-title" lines={[t.craftTitle]} className="vinyl--room" />
        <p className="wall-text craft-lede">{t.craftIntro}</p>
        <div className="stack">
          {t.stack.map((g) => (
            <div className="stack-group" key={g.group}>
              <h3 className="mini-title">{g.group}</h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <RoomFloor href="#contacto" name={t.guestTitle} />
    </section>
  )
}

function Guestbook() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      location.href = `mailto:${contact.email}`
    }
  }
  return (
    <section className="room wall-cobalt guestbook" id="contacto" aria-labelledby="guest-title">
      <div className="room-inner">
        <Vinyl id="guest-title" lines={[t.guestTitle]} className="vinyl--room" />
        <p className="wall-text guest-lede">{t.guestIntro}</p>
        <a className="guest-mail" href={`mailto:${contact.email}`}>
          {contact.email.split('@')[0]}
          <wbr />@{contact.email.split('@')[1]}
        </a>
        <div className="guest-actions">
          <a className="button button--white" href={`mailto:${contact.email}`}>
            {t.writeMe}
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <button type="button" className="button button--line" onClick={copyEmail}>
            {copied ? t.copied : t.copy}
          </button>
          <span className="sr-only" role="status">
            {copied ? t.copied : ''}
          </span>
        </div>
        <ul className="guest-list">
          <li>
            <a href={contact.phoneHref}>{contact.phone}</a>
          </li>
          <li>
            <a href={contact.githubHref} target="_blank" rel="noopener noreferrer">
              {contact.github}
            </a>
          </li>
          <li>{t.location}</li>
        </ul>
      </div>
      <footer className="floor floor--end">
        <span>Cristian Jaramillo García · 2026</span>
        <span>{t.footer}</span>
      </footer>
    </section>
  )
}

export default function App() {
  const { t, lang } = useLang()
  const scope = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<{ work: Work; origin: HTMLElement } | null>(null)
  const onOpen = useCallback((work: Work, origin: HTMLElement) => setOpen({ work, origin }), [])
  const onClosed = useCallback(() => setOpen(null), [])

  useExhibitionMotion(scope, lang)

  return (
    <div ref={scope}>
      <a className="skip" href="#proyectos">
        {t.skip}
      </a>
      <Directory />
      <main>
        <Entrance onOpen={onOpen} />
        <ProjectsRoom onOpen={onOpen} />
        <CareerRoom />
        <CraftRoom />
        <Guestbook />
      </main>
      <Viewer work={open?.work ?? null} origin={open?.origin ?? null} onClosed={onClosed} />
    </div>
  )
}
