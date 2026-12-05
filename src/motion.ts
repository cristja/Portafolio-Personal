import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { startSmooth, stopSmooth } from './smooth'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/*
 * Gramática de movimiento de la exposición (v2, "el scroll cuenta la historia"):
 * - el vinilo se pega letra por letra y, al salir, se despega en 3D;
 * - la entrada es una escena fijada: la cámara entra al cuadro de QueenBee hasta llenar la pantalla;
 * - cada sala nueva llega como un muro que se despliega desde una tarjeta redondeada;
 * - la sala de proyectos se recorre en horizontal, con profundidad (números al fondo, imagen dentro del marco)
 *   y los cuadros se inclinan con la velocidad del paso;
 * - la trayectoria enciende su frase palabra por palabra y dibuja la cinta de cada entrada;
 * - el oficio corre en cintas que responden a la velocidad del scroll;
 * - en el libro de visitas el correo se pega en vinilo y al final se apagan las luces.
 * Con prefers-reduced-motion no corre nada: todo está visible y quieto desde el CSS.
 */

const EASE_OUT = 'expo.out'

function pressVinyl(chars: Element[] | NodeListOf<Element>, at = 0, tl?: gsap.core.Timeline) {
  const vars: gsap.TweenVars = {
    opacity: 0,
    yPercent: -18,
    scale: 1.08,
    rotate: () => gsap.utils.random(-5, 5),
    duration: 0.5,
    ease: EASE_OUT,
    stagger: { each: 0.03, ease: 'power1.in' },
  }
  return tl ? tl.from(chars, vars, at) : gsap.from(chars, vars)
}

function lightUp(light: Element | null, frame: Element | null, tl: gsap.core.Timeline, at: number | string) {
  if (light) tl.fromTo(light, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' }, at)
  if (frame)
    tl.fromTo(frame, { '--shadow-a': 0.15 }, { '--shadow-a': 0.55, duration: 0.6, ease: 'power2.out' }, '<')
}

/** Cifras de la entrada: cuentan desde cero, conservando el "+" y el formato. */
function countUp(el: HTMLElement, at: number, tl: gsap.core.Timeline) {
  const raw = el.dataset.count ?? el.textContent ?? ''
  const n = parseInt(raw, 10)
  if (Number.isNaN(n)) return
  const suffix = raw.replace(/^\d+/, '')
  const o = { v: 0 }
  tl.to(
    o,
    {
      v: n,
      duration: 1.4,
      ease: 'power3.out',
      onUpdate: () => {
        el.textContent = `${Math.round(o.v)}${suffix}`
      },
    },
    at,
  )
}

/*
 * Escenario Bauhaus: la figura llega, las piezas se arman (cada una según su data-a),
 * aparece el letrero dentro de la figura y la cámara entra en ella hasta que su color
 * es todo el muro. Ocupa 0.82 de tiempo desde `at`.
 */
function bauhaus(tl: gsap.core.Timeline, stage: HTMLElement, at: number) {
  const vw = () => window.innerWidth
  const vh = () => window.innerHeight
  const cx = Number(stage.dataset.cx)
  const cy = Number(stage.dataset.cy)
  const r = Number(stage.dataset.r)
  const u = () => Math.max(vw() / 1600, vh() / 1000)
  const dx = () => (cx - 800) * u()
  const dy = () => (cy - 500) * u()
  // Escala para que el círculo inscrito cubra hasta la esquina más lejana: así cualquier figura llena el muro.
  const cover = () => (Math.hypot(vw() / 2 + Math.abs(dx()), vh() / 2 + Math.abs(dy())) / (r * u())) * 1.04
  const target = stage.querySelector('.bh-target')
  const layer = stage.querySelector('.bh-layer')
  const sign = stage.querySelector('.bh-sign')
  const pieces = Array.from(stage.querySelectorAll<SVGElement>('.bh-layer [data-a]'))
  const out = { duration: 0.16, ease: 'power3.out' }

  const rise = Number(stage.dataset.rise)
  if (rise) tl.from(target, { y: () => rise * u(), duration: 0.3, ease: 'power2.out' }, at)
  else tl.from(target, { scale: 0.2, rotation: Number(stage.dataset.rot), opacity: 0, duration: 0.2, ease: 'back.out(1.6)' }, at)
  pieces.forEach((p, i) => {
    const o = p.dataset.o
    const when = at + 0.02 + (i / Math.max(pieces.length - 1, 1)) * 0.16
    switch (p.dataset.a) {
      case 'x':
        tl.from(p, { scaleX: 0, transformOrigin: o ?? '0% 50%', ...out }, when)
        break
      case 'y':
        tl.from(p, { scaleY: 0, transformOrigin: o ?? '50% 100%', ...out }, when)
        break
      case 'pop':
        tl.from(p, { scale: 0, transformOrigin: o ?? '50% 50%', ...out, ease: 'back.out(1.8)' }, when)
        break
      case 'drop':
        tl.from(p, { scale: 0, y: -120, transformOrigin: '50% 50%', ...out, ease: 'back.out(2)' }, when)
        break
      case 'spin':
        tl.from(p, { scale: 0, rotation: -120, transformOrigin: '50% 50%', ...out, ease: 'back.out(1.4)' }, when)
        break
      case 'slide': {
        const [x, y] = (p.dataset.from ?? '0,0').split(',').map(Number)
        tl.from(p, { x, y, ...out }, when)
        break
      }
      case 'draw':
        tl.from(p, { strokeDashoffset: 1, duration: 0.2, ease: 'none' }, when)
        break
    }
    // Algunas piezas orbitan la figura mientras te acercas, como si caminaras alrededor.
    if (p.dataset.orbit) tl.to(p, { rotation: Number(p.dataset.orbit), svgOrigin: `${cx} ${cy}`, duration: 0.6, ease: 'none' }, at + 0.14)
  })
  tl.fromTo(sign, { scale: 0.3, x: dx, y: dy, opacity: 0 }, { scale: 0.32, opacity: 1, duration: 0.1, ease: 'none' }, at + 0.24)
    // Entrar: la figura crece hasta ser el muro siguiente y el resto pasa de largo.
    .to(target, { scale: cover, duration: 0.5, ease: 'power2.in' }, at + 0.32)
    .to(layer, { scale: 2.6, opacity: 0, duration: 0.42, ease: 'power2.in' }, at + 0.32)
    .to(sign, { scale: 1, x: 0, y: 0, duration: 0.5, ease: 'power2.in' }, at + 0.32)
    .to(sign, { opacity: 0, y: -40, duration: 0.08, ease: 'none' }, at + 0.8)
}

export function useExhibitionMotion(scope: RefObject<HTMLElement | null>, lang: string) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 1024px) and (min-height: 620px)',
          fine: '(hover: hover) and (pointer: fine)',
        },
        (ctx) => {
          const { motion, desktop, fine } = ctx.conditions as { motion: boolean; desktop: boolean; fine: boolean }
          if (!motion) return
          const q = gsap.utils.selector(scope)
          const vw = () => window.innerWidth
          const vh = () => window.innerHeight

          startSmooth()
          const restoreCounts = () =>
            q('#entrada .figures dt').forEach((dt: HTMLElement) => (dt.textContent = dt.dataset.count ?? dt.textContent))

          // Recorrido: una línea bajo el directorio marca cuánto de la exposición llevas.
          gsap.fromTo(
            '.tour',
            { scaleX: 0 },
            { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } },
          )

          /* ---------------- Entrada ---------------- */

          const entrance = gsap.timeline({ defaults: { ease: EASE_OUT } })
          pressVinyl(q('#entrada .vinyl-ch'), 0.1, entrance)
          entrance.from(q('.entrance-text > *'), { opacity: 0, y: 14, duration: 0.5, stagger: 0.07 }, 0.45)
          q('#entrada .figures dt').forEach((dt: HTMLElement, i: number) => countUp(dt, 0.7 + i * 0.12, entrance))
          q('.entrance-wall .work').forEach((w: Element, i: number) => {
            entrance.from(w.querySelector('.frame'), { opacity: 0, y: -16, duration: 0.55 }, 0.55 + i * 0.09)
            lightUp(w.querySelector('.light'), w.querySelector('.frame'), entrance, 0.85 + i * 0.16)
          })
          entrance.from(
            q('.entrance-wall .label'),
            { clipPath: 'inset(0 100% 0 0)', duration: 0.7, ease: 'power3.inOut', clearProps: 'clipPath' },
            1.05,
          )
          entrance.from(q('#entrada .floor > *'), { opacity: 0, duration: 0.4, stagger: 0.06 }, 0.9)

          const room = q('#entrada')[0] as HTMLElement
          const grand = q('.entrance-wall .work--grand')[0] as HTMLElement
          const others = q('.entrance-wall .work:not(.work--grand)') as HTMLElement[]
          gsap.set(q('#entrada .vinyl-line'), { perspective: 600 })

          if (desktop) {
            // La cámara camina hacia la Sala 1: el nombre se despega, las obras se descuelgan,
            // y al fondo se arma una composición Bauhaus por cuyo círculo entramos a la sala.
            const walkIn = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: room,
                start: 'top top',
                end: () => `+=${vh() * 1.6}`,
                pin: true,
                scrub: 0.7,
                invalidateOnRefresh: true,
                anticipatePin: 1,
              },
            })
            walkIn
              .to(
                q('#entrada .vinyl-ch'),
                {
                  rotationX: -95,
                  y: () => gsap.utils.random(-60, -20),
                  transformOrigin: '50% 0%',
                  duration: 0.3,
                  stagger: { each: 0.01, from: 'random' },
                },
                0,
              )
              .to(q('.entrance-text'), { y: -80, opacity: 0, duration: 0.25 }, 0)
              .to(q('#entrada .floor'), { yPercent: 100, opacity: 0, duration: 0.2 }, 0)
              .to(q('.entrance-wall .label'), { y: 40, opacity: 0, duration: 0.2 }, 0.04)
              .to(grand, { x: () => -vw() * 0.5, y: 40, rotation: -8, opacity: 0, duration: 0.4 }, 0.06)
              .to(others[0], { x: () => vw() * 0.5, y: -50, rotation: 9, opacity: 0, duration: 0.4 }, 0.08)
              .to(others[1], { x: () => vw() * 0.42, y: 90, rotation: -7, opacity: 0, duration: 0.4 }, 0.1)
              .to(q('#entrada .vinyl'), { opacity: 0, duration: 0.08 }, 0.24)

            // Sobre el muro cobalto se arma una composición y entramos en su círculo bermellón: la Sala 1.
            bauhaus(walkIn, q('#entrada .bh-stage')[0] as HTMLElement, 0.16)
          } else {
            // En celular: sin fijar; el nombre se despega mientras sales y las obras flotan a otra velocidad.
            gsap.to(q('#entrada .vinyl-ch'), {
              rotationX: -95,
              transformOrigin: '50% 0%',
              stagger: { each: 0.01, from: 'random' },
              ease: 'none',
              scrollTrigger: { trigger: room, start: 'top top', end: 'center top', scrub: 0.5 },
            })
            q('.entrance-wall .work').forEach((w: Element, i: number) =>
              gsap.to(w, {
                yPercent: -10 - i * 8,
                ease: 'none',
                scrollTrigger: { trigger: room, start: 'top top', end: 'bottom top', scrub: true },
              }),
            )
          }

          /* ---------------- Muros que se despliegan ---------------- */

          // En celular cada sala llega como una tarjeta que se abre; en escritorio lo hacen las antesalas Bauhaus.
          if (!desktop) q('#proyectos, #trayectoria, #oficio, #contacto').forEach((wall: Element) => {
            gsap.fromTo(
              wall,
              { clipPath: 'inset(4% 4% 0% 4% round 24px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 0px)',
                ease: 'none',
                scrollTrigger: { trigger: wall, start: 'top bottom', end: 'top 15%', scrub: true },
              },
            )
          })

          // Antesala Bauhaus antes de una sala: se fija una pantalla y se recorre en poco scroll.
          const portal = (variant: string) => {
            if (!desktop) return
            const el = q(`.portal[data-portal="${variant}"]`)[0] as HTMLElement
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: 'top top',
                end: () => `+=${vh() * 1.1}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            })
            bauhaus(tl, el.querySelector('.bh-stage') as HTMLElement, 0.04)
            tl.to({}, { duration: 0.1 })
          }

          /* ---------------- Títulos de sala ---------------- */

          q('.room:not(#entrada) .vinyl').forEach((title: Element) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: title, start: 'top 82%', once: true } })
            pressVinyl(title.querySelectorAll('.vinyl-ch'), 0, tl)
          })

          /* ---------------- Sala 1: proyectos ---------------- */

          const exhibits = q('#proyectos .exhibit') as HTMLElement[]
          const works = exhibits.map((ex) => ex.querySelector('.work') as HTMLElement)

          if (desktop) {
            const track = q('.projects-track')[0] as HTMLElement
            const bar = q('.projects-progress span')[0] as HTMLElement
            const distance = () => track.scrollWidth - vw()

            // Los cuadros se inclinan con la velocidad del paso y vuelven a quedar rectos al detenerse.
            const lean = { skew: 0 }
            const setSkew = gsap.quickSetter(works, 'skewX', 'deg')
            const clampSkew = gsap.utils.clamp(-7, 7)

            const walk = gsap.to(track, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: '#proyectos',
                start: 'top top',
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
                anticipatePin: 1,
                onUpdate: (self) => {
                  gsap.set(bar, { scaleX: self.progress })
                  const s = clampSkew(self.getVelocity() / -380)
                  if (Math.abs(s) > Math.abs(lean.skew)) {
                    lean.skew = s
                    gsap.to(lean, {
                      skew: 0,
                      duration: 0.9,
                      ease: 'power3',
                      overwrite: true,
                      onUpdate: () => setSkew(lean.skew),
                    })
                  }
                },
              },
            })

            exhibits.forEach((ex) => {
              const canvas = ex.querySelector('.canvas')
              const img = ex.querySelector('.canvas img')
              const tl = gsap.timeline({
                scrollTrigger: { trigger: ex, containerAnimation: walk, start: 'left 82%', once: true },
              })
              tl.from(ex.querySelector('.frame'), { opacity: 0, y: -18, duration: 0.5, ease: EASE_OUT })
                .from(canvas, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.9, ease: 'power4.inOut' }, 0.05)
                .from(img, { scale: 1.35, duration: 1.2, ease: EASE_OUT }, 0.05)
              lightUp(ex.querySelector('.light'), ex.querySelector('.frame'), tl, 0.25)
              tl.from(
                ex.querySelectorAll('.label > *'),
                { opacity: 0, y: 14, duration: 0.45, ease: EASE_OUT, stagger: 0.05 },
                0.35,
              )

              // Profundidad: la imagen se desliza dentro del marco y el número del fondo va más lento.
              if (img)
                gsap.fromTo(
                  img,
                  { xPercent: -5 },
                  {
                    xPercent: 5,
                    ease: 'none',
                    scrollTrigger: { trigger: ex, containerAnimation: walk, start: 'left right', end: 'right left', scrub: true },
                  },
                )
              // El celular flota delante del cuadro: entra girando y se mueve más rápido (está más cerca).
              const phone = ex.querySelector('.phone')
              if (phone) {
                tl.from(phone, { y: 90, rotation: 10, opacity: 0, duration: 0.8, ease: EASE_OUT }, 0.3)
                gsap.fromTo(
                  phone,
                  { x: 90 },
                  {
                    x: -90,
                    ease: 'none',
                    scrollTrigger: { trigger: ex, containerAnimation: walk, start: 'left right', end: 'right left', scrub: true },
                  },
                )
              }
              gsap.fromTo(
                ex.querySelector('.exhibit-n'),
                { x: 220 },
                {
                  x: -220,
                  ease: 'none',
                  scrollTrigger: { trigger: ex, containerAnimation: walk, start: 'left right', end: 'right left', scrub: true },
                },
              )
            })
          } else {
            exhibits.forEach((ex) => {
              const canvas = ex.querySelector('.canvas')
              const img = ex.querySelector('.canvas img')
              const tl = gsap.timeline({ scrollTrigger: { trigger: ex, start: 'top 78%', once: true } })
              tl.from(ex.querySelector('.frame'), { opacity: 0, y: -14, duration: 0.5, ease: EASE_OUT })
                .from(canvas, { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.8, ease: 'power4.inOut' }, 0.05)
              lightUp(ex.querySelector('.light'), ex.querySelector('.frame'), tl, 0.2)
              tl.from(
                ex.querySelectorAll('.label > *'),
                { opacity: 0, y: 10, duration: 0.4, ease: EASE_OUT, stagger: 0.05 },
                0.3,
              )
              const phone = ex.querySelector('.phone')
              if (phone) {
                tl.from(phone, { y: 50, rotation: 8, opacity: 0, duration: 0.7, ease: EASE_OUT }, 0.25)
                gsap.to(phone, {
                  yPercent: -18,
                  ease: 'none',
                  scrollTrigger: { trigger: ex, start: 'top bottom', end: 'bottom top', scrub: true },
                })
              }
              if (img)
                gsap.fromTo(
                  img,
                  { yPercent: -4, scale: 1.12 },
                  {
                    yPercent: 4,
                    scale: 1.12,
                    ease: 'none',
                    scrollTrigger: { trigger: ex, start: 'top bottom', end: 'bottom top', scrub: true },
                  },
                )
            })
          }
          gsap.from(q('.projects-intro > *'), {
            opacity: 0,
            y: 18,
            duration: 0.55,
            ease: EASE_OUT,
            stagger: 0.08,
            scrollTrigger: { trigger: '#proyectos', start: 'top 60%', once: true },
          })

          portal('grid')

          /* ---------------- Sala 2: trayectoria ---------------- */

          // La frase se enciende palabra por palabra al ritmo del scroll (fijada en escritorio).
          const words = q('#trayectoria .statement-w')
          gsap.fromTo(
            words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: desktop
                ? {
                    trigger: q('#trayectoria .statement-pin')[0],
                    start: 'center center',
                    end: () => `+=${vh() * 0.9}`,
                    pin: true,
                    scrub: 0.5,
                    invalidateOnRefresh: true,
                  }
                : { trigger: q('#trayectoria .statement')[0], start: 'top 80%', end: 'bottom 35%', scrub: 0.5 },
            },
          )

          // Cada entrada dibuja su cinta en la pared y luego cuelga su contenido.
          q('#trayectoria .timeline > li').forEach((li: Element) => {
            gsap.fromTo(
              li.querySelector('.tape'),
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: { trigger: li, start: 'top 90%', end: 'top 45%', scrub: 0.4 },
              },
            )
            const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 78%', once: true } })
            tl.from(li.querySelector('.timeline-when'), { x: -30, opacity: 0, duration: 0.6, ease: EASE_OUT })
              .from(li.querySelector('.timeline-what'), { yPercent: 60, opacity: 0, duration: 0.7, ease: EASE_OUT }, 0.08)
              .from(li.querySelector('.timeline-where'), { opacity: 0, duration: 0.5 }, 0.25)
          })
          // Los logros llegan como piezas que se cuelgan en la pared, una tras otra.
          gsap.from(q('#trayectoria .tile'), {
            y: 40,
            rotation: () => gsap.utils.random(-6, 6),
            scale: 0.92,
            opacity: 0,
            duration: 0.7,
            ease: EASE_OUT,
            stagger: { each: 0.07, from: 'start' },
            scrollTrigger: { trigger: q('#trayectoria .tiles')[0], start: 'top 82%', once: true },
          })
          gsap.from(q('#trayectoria .tile .picto'), {
            scale: 0.4,
            rotation: -30,
            duration: 0.8,
            ease: 'back.out(2)',
            stagger: 0.07,
            delay: 0.15,
            scrollTrigger: { trigger: q('#trayectoria .tiles')[0], start: 'top 82%', once: true },
          })
          gsap.from(q('#trayectoria .meter i.on'), {
            scaleX: 0,
            transformOrigin: '0 50%',
            duration: 0.5,
            ease: 'power3.out',
            stagger: 0.06,
            scrollTrigger: { trigger: q('#trayectoria .langs')[0], start: 'top 85%', once: true },
          })
          gsap.from(q('#trayectoria .career-foot > *'), {
            opacity: 0,
            y: 24,
            duration: 0.6,
            ease: EASE_OUT,
            stagger: 0.09,
            scrollTrigger: { trigger: q('#trayectoria .career-foot')[0], start: 'top 82%', once: true },
          })

          portal('triangles')

          /* ---------------- Sala 3: oficio ---------------- */

          gsap.from(q('#oficio .craft-lede'), {
            opacity: 0,
            y: 16,
            duration: 0.6,
            ease: EASE_OUT,
            scrollTrigger: { trigger: '#oficio', start: 'top 55%', once: true },
          })

          // Cintas: corren solas, se aceleran con el scroll y cambian de sentido al subir.
          const rows = q('#oficio .marquee-track') as HTMLElement[]
          const state = { boost: 0, dir: 1 }
          const pos = rows.map(() => 0)
          const marqueeST = ScrollTrigger.create({
            trigger: '#oficio',
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              state.dir = self.direction
              state.boost = Math.min(Math.abs(self.getVelocity()) / 120, 14)
            },
          })
          const tick = (_t: number, dt: number) => {
            if (!marqueeST.isActive) return
            state.boost *= 0.92
            rows.forEach((row, i) => {
              const half = row.scrollWidth / 2
              if (!half) return
              const speed = (0.045 + state.boost * 0.05) * dt * state.dir * (i % 2 ? 1 : -1)
              pos[i] = gsap.utils.wrap(-half, 0, pos[i] + speed)
              row.style.transform = `translate3d(${pos[i]}px,0,0)`
            })
          }
          gsap.ticker.add(tick)

          // Las fichas del oficio vuelan y se acomodan en su sitio, como etiquetas que se pegan.
          q('#oficio .stack-group').forEach((g: Element, i: number) => {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: g, start: 'top 85%', once: true },
              delay: (i % 2) * 0.08,
            })
            tl.from(g, { clipPath: 'inset(0 100% 0 0)', duration: 0.7, ease: 'power3.inOut', clearProps: 'clipPath' }).from(
              g.querySelectorAll('li'),
              {
                x: () => gsap.utils.random(-140, 140),
                y: () => gsap.utils.random(-90, 60),
                rotation: () => gsap.utils.random(-22, 22),
                opacity: 0,
                duration: 0.9,
                ease: EASE_OUT,
                stagger: { each: 0.035, from: 'random' },
              },
              0.15,
            )
          })

          portal('sunset')

          /* ---------------- Libro de visitas ---------------- */

          gsap.set(q('#contacto .guest-mail-part'), { perspective: 500 })
          const guest = gsap.timeline({
            scrollTrigger: { trigger: q('#contacto .guest-mail')[0], start: 'top 88%', end: 'top 40%', scrub: 0.6 },
          })
          guest
            .from(q('#contacto .mail-ch'), {
              rotationX: 100,
              y: 20,
              opacity: 0,
              transformOrigin: '50% 0%',
              ease: 'power2.out',
              stagger: 0.03,
              duration: 0.5,
            })
            .fromTo(
              q('#contacto .guest-mail-line path'),
              { strokeDashoffset: 1, strokeDasharray: '1 1' },
              { strokeDashoffset: 0, ease: 'power1.inOut', duration: 0.5 },
              '-=0.2',
            )
          gsap.from(q('#contacto .guest-lede, #contacto .guest-actions, #contacto .guest-list'), {
            opacity: 0,
            y: 16,
            duration: 0.55,
            ease: EASE_OUT,
            stagger: 0.1,
            scrollTrigger: { trigger: '#contacto', start: 'top 55%', once: true },
          })

          /* ---------------- Cursor: foco, cuadros que se inclinan, botones magnéticos ---------------- */

          if (fine) {
            const torch = q('.torch')[0] as HTMLElement
            const tx = gsap.quickTo(torch, 'x', { duration: 0.6, ease: 'power3' })
            const ty = gsap.quickTo(torch, 'y', { duration: 0.6, ease: 'power3' })
            const lights = q('.lights-off')[0] as HTMLElement
            const onMove = (e: PointerEvent) => {
              tx(e.clientX)
              ty(e.clientY)
              torch.style.opacity = '1'
              const r = lights.getBoundingClientRect()
              lights.style.setProperty('--mx', `${e.clientX - r.left}px`)
              lights.style.setProperty('--my', `${e.clientY - r.top}px`)
            }
            const onLeave = () => (torch.style.opacity = '0')
            window.addEventListener('pointermove', onMove, { passive: true })
            document.documentElement.addEventListener('pointerleave', onLeave)

            // Al final del recorrido se apagan las luces: solo queda el foco del cursor.
            gsap.fromTo(
              lights,
              { opacity: 0 },
              {
                opacity: 1,
                ease: 'none',
                scrollTrigger: { trigger: '#contacto', start: 'center bottom', end: 'bottom bottom', scrub: true },
              },
            )

            // Cuadros: se inclinan hacia el cursor como si los miraras de lado.
            const cleanups: (() => void)[] = []
            q('.frame').forEach((frame: HTMLElement) => {
              const canvas = frame.querySelector('.canvas') as HTMLElement
              gsap.set(canvas, { transformPerspective: 900 })
              const rx = gsap.quickTo(canvas, 'rotationX', { duration: 0.5, ease: 'power3' })
              const ry = gsap.quickTo(canvas, 'rotationY', { duration: 0.5, ease: 'power3' })
              const move = (e: PointerEvent) => {
                const r = frame.getBoundingClientRect()
                ry(((e.clientX - r.left) / r.width - 0.5) * 9)
                rx(((e.clientY - r.top) / r.height - 0.5) * -9)
              }
              const leave = () => {
                rx(0)
                ry(0)
              }
              frame.addEventListener('pointermove', move)
              frame.addEventListener('pointerleave', leave)
              cleanups.push(() => {
                frame.removeEventListener('pointermove', move)
                frame.removeEventListener('pointerleave', leave)
              })
            })

            // Botones magnéticos: se dejan atraer un poco por el cursor y vuelven con un rebote corto.
            q('.magnet').forEach((m: HTMLElement) => {
              const mx = gsap.quickTo(m, 'x', { duration: 0.4, ease: 'power3' })
              const my = gsap.quickTo(m, 'y', { duration: 0.4, ease: 'power3' })
              const move = (e: PointerEvent) => {
                const r = m.getBoundingClientRect()
                mx((e.clientX - (r.left + r.width / 2)) * 0.3)
                my((e.clientY - (r.top + r.height / 2)) * 0.4)
              }
              const leave = () => gsap.to(m, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' })
              m.addEventListener('pointermove', move)
              m.addEventListener('pointerleave', leave)
              cleanups.push(() => {
                m.removeEventListener('pointermove', move)
                m.removeEventListener('pointerleave', leave)
              })
            })

            return () => {
              window.removeEventListener('pointermove', onMove)
              document.documentElement.removeEventListener('pointerleave', onLeave)
              cleanups.forEach((c) => c())
              gsap.ticker.remove(tick)
              restoreCounts()
              stopSmooth()
            }
          }

          return () => {
            gsap.ticker.remove(tick)
            restoreCounts()
            stopSmooth()
          }
        },
      )

      return () => mm.revert()
    },
    { scope, dependencies: [lang], revertOnUpdate: true },
  )

  // Las fuentes cargan tarde y las imágenes cambian medidas: recalcular.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])
}
