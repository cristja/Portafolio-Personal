import { useCallback, useEffect, useRef, useState } from 'react'
import { contact, works, type Work } from './content'
import { useLang } from './i18n'
import { Artwork, Label } from './components/Artwork'
import { Viewer } from './components/Viewer'
import { Vinyl } from './components/Vinyl'
import { Picto, TechMark } from './components/Icons'
import { useExhibitionMotion } from './motion'
import { BauhausStage, type Variant } from './components/Bauhaus'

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
    // Las antesalas Bauhaus ya cuentan como la sala a la que llevan.
    els.push(...document.querySelectorAll<HTMLElement>('.portal[data-room]'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target as HTMLElement
          if (e.isIntersecting) setCurrent(`#${el.dataset.room ?? el.id}`)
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
      <span className="tour" aria-hidden="true" />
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
                <dt data-count={f.n}>{f.n}</dt>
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
      <div className="doorway">
        <BauhausStage variant="entrance" n={t.roomLabel(1)} name={t.rooms.projects} />
      </div>
      <div className="floor">
        <a href="#proyectos" className="floor-room">
          <span className="floor-n">{t.roomLabel(1)} · </span>
          {t.rooms.projects}
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
        <span className="scroll-cue" aria-hidden="true">
          <span className="scroll-cue-line" />
          {t.scrollCue}
        </span>
        <span className="magnet">
          <a href={`mailto:${contact.email}`} className="floor-action">
            {t.writeMe}
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </span>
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

/** Antesala Bauhaus entre dos salas (solo escritorio con movimiento; decorativa). */
function Portal({ wall, variant, room, n, name }: { wall: string; variant: Variant; room: string; n?: number; name: string }) {
  const { t } = useLang()
  return (
    <div className={`portal ${wall}`} data-portal={variant} data-room={room}>
      <BauhausStage variant={variant} n={n ? t.roomLabel(n) : undefined} name={name} />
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
        {works.map((w, i) => (
          <article className={`exhibit ${w.published ? '' : 'exhibit--unreleased'}`} key={w.id} aria-label={w.title}>
            <span className="exhibit-n" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="exhibit-piece">
              <Artwork work={w} size={w.id === 'vr' ? 'small' : 'mid'} onOpen={onOpen} />
              {w.imageMobile && (
                <span className="phone" aria-hidden="true">
                  <img src={w.imageMobile} alt="" width={390} height={844} loading="lazy" decoding="async" />
                </span>
              )}
            </div>
            <Label work={w} short />
          </article>
        ))}
      </div>
      <div className="projects-progress" aria-hidden="true">
        <span />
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
        <div className="statement-pin">
          <p className="statement">
            {t.careerStatement.split(' ').map((w, i) => (
              <span className="statement-w" key={i}>
                {w}{' '}
              </span>
            ))}
          </p>
        </div>
        <ol className="timeline">
          {t.career.map((c) => (
            <li key={c.what} className={c.points.length ? 'timeline-main' : ''}>
              <span className="tape" aria-hidden="true" />
              <p className="timeline-when">
                <Picto name={c.points.length ? 'apps' : c.where === 'SENA' ? 'cap' : 'school'} className="timeline-picto" />
                {c.when}
              </p>
              <div>
                <h3 className="timeline-what">{c.what}</h3>
                <p className="timeline-where">{c.where}</p>
                {c.points.length > 0 && (
                  <>
                    <ul className="tiles">
                      {t.tiles.map((tile) => (
                        <li className="tile" key={tile.icon}>
                          <Picto name={tile.icon} />
                          <b className="tile-big">{tile.big}</b>
                          <span className="tile-small">{tile.small}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="sr-only">
                      {c.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </>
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
                  <span className="meter" aria-hidden="true" data-level={/A2/.test(lvl) ? 2 : 6}>
                    {[0, 1, 2, 3, 4, 5].map((n) => (
                      <i key={n} className={n < (/A2/.test(lvl) ? 2 : 6) ? 'on' : ''} />
                    ))}
                  </span>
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
      </div>
      <div className="marquee" aria-hidden="true">
        {[0, 1].map((row) => {
          const items = t.stack.flatMap((g) => g.items)
          const seq = row ? [...items].reverse() : items
          return (
            <div className={`marquee-row ${row ? 'marquee-row--line' : ''}`} key={row}>
              <div className="marquee-track">
                {[0, 1].map((copy) => (
                  <span className="marquee-seq" key={copy}>
                    {seq.map((it) => (
                      <span className="marquee-item" key={it}>
                        {it}
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <div className="room-inner room-inner--tight">
        <div className="stack">
          {t.stack.map((g) => (
            <div className="stack-group" key={g.group}>
              <h3 className="mini-title">{g.group}</h3>
              <ul className="logos">
                {g.items.map((i) => (
                  <li key={i} className="logo-tile">
                    <TechMark name={i} />
                    <span>{i}</span>
                  </li>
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
          <span className="sr-only">{contact.email}</span>
          <span aria-hidden="true" className="guest-mail-text">
            {[contact.email.split('@')[0], '@' + contact.email.split('@')[1]].map((part, pi) => (
              <span className="guest-mail-part" key={pi}>
                {Array.from(part).map((ch, ci) => (
                  <span className="mail-ch" key={ci}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </span>
          <svg className="guest-mail-line" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength={1} d="M2 14 C 80 4, 140 22, 220 12 S 360 4, 440 14 S 560 20, 598 8" />
          </svg>
        </a>
        <div className="guest-actions">
          <span className="magnet">
            <a className="button button--white" href={`mailto:${contact.email}`}>
              {t.writeMe}
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </span>
          <span className="magnet">
            <button type="button" className="button button--line" onClick={copyEmail}>
              {copied ? t.copied : t.copy}
            </button>
          </span>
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
      <div className="lights-off" aria-hidden="true" />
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
        <Portal wall="wall-vermilion" variant="grid" room="trayectoria" n={2} name={t.rooms.career} />
        <CareerRoom />
        <Portal wall="wall-yellow" variant="triangles" room="oficio" n={3} name={t.rooms.craft} />
        <CraftRoom />
        <Portal wall="wall-white" variant="sunset" room="contacto" name={t.rooms.guestbook} />
        <Guestbook />
      </main>
      <div className="torch" aria-hidden="true" />
      <Viewer work={open?.work ?? null} origin={open?.origin ?? null} onClosed={onClosed} />
    </div>
  )
}
