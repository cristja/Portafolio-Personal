import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/*
 * Gramática de movimiento de la exposición:
 * - el vinilo se pega letra por letra, una sola vez;
 * - cada sala se monta en un solo movimiento: obras, luces y fichas;
 * - cada obra se enciende con su luz de foco al llegar;
 * - la sala de proyectos se recorre en horizontal, fijada, solo en escritorio.
 * Con prefers-reduced-motion no corre nada: todo está visible y encendido desde el CSS.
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
    tl.fromTo(
      frame,
      { '--shadow-a': 0.15 },
      { '--shadow-a': 0.55, duration: 0.6, ease: 'power2.out' },
      '<',
    )
}

export function useExhibitionMotion(scope: RefObject<HTMLElement | null>, lang: string) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 1024px) and (min-height: 620px)',
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean }
          if (!motion) return
          const q = gsap.utils.selector(scope)

          // Entrada: el nombre se pega, el texto de muro aparece y las tres obras se encienden.
          const entrance = gsap.timeline({ defaults: { ease: EASE_OUT } })
          pressVinyl(q('#entrada .vinyl-ch'), 0.1, entrance)
          entrance.from(q('.entrance-text > *'), { opacity: 0, y: 14, duration: 0.5, stagger: 0.07 }, 0.45)
          q('.entrance-wall .work').forEach((w: Element, i: number) => {
            entrance.from(w.querySelector('.frame'), { opacity: 0, y: -16, duration: 0.55 }, 0.55 + i * 0.09)
            lightUp(w.querySelector('.light'), w.querySelector('.frame'), entrance, 0.85 + i * 0.16)
          })
          entrance.from(q('.entrance-wall .label'), { opacity: 0, x: -10, duration: 0.45 }, 1.05)
          entrance.from(q('#entrada .floor > *'), { opacity: 0, duration: 0.4, stagger: 0.06 }, 0.9)

          // Títulos de sala: vinilo letra por letra al llegar, una vez.
          q('.room:not(#entrada) .vinyl').forEach((title: Element) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: title, start: 'top 82%', once: true } })
            pressVinyl(title.querySelectorAll('.vinyl-ch'), 0, tl)
          })

          // Trayectoria: las entradas de la línea de tiempo se cuelgan una tras otra, con su filete.
          const career = gsap.timeline({ scrollTrigger: { trigger: '#trayectoria', start: 'top 62%', once: true } })
          career
            .from(q('#trayectoria .timeline > li'), { opacity: 0, y: 22, duration: 0.6, ease: EASE_OUT, stagger: 0.09 }, 0)
            .from(q('#trayectoria .career-foot > *'), { opacity: 0, y: 16, duration: 0.5, ease: EASE_OUT, stagger: 0.06 }, 0.35)

          // Oficio: cada grupo se rotula de izquierda a derecha, como vinilo que se aplica en tira.
          gsap.from(q('#oficio .craft-lede'), {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#oficio', start: 'top 62%', once: true },
          })
          q('#oficio .stack-group').forEach((g: Element, i: number) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: g, start: 'top 85%', once: true }, delay: (i % 2) * 0.08 })
            tl.from(g, { clipPath: 'inset(0 100% 0 0)', duration: 0.7, ease: 'power3.inOut', clearProps: 'clipPath' }).from(
              g.querySelectorAll('li'),
              { x: -14, opacity: 0, duration: 0.45, ease: EASE_OUT, stagger: 0.035 },
              0.2,
            )
          })

          // Libro de visitas: el correo se descubre como una tira de vinilo; lo demás aparece quieto.
          const guest = gsap.timeline({ scrollTrigger: { trigger: '#contacto', start: 'top 62%', once: true } })
          guest
            .from(q('#contacto .guest-lede'), { opacity: 0, duration: 0.4, ease: 'power2.out' })
            .from(q('#contacto .guest-mail'), { clipPath: 'inset(0 100% 0 0)', duration: 0.8, ease: 'power3.inOut', clearProps: 'clipPath' }, 0.15)
            .from(q('#contacto .guest-actions, #contacto .guest-list'), { opacity: 0, y: 10, duration: 0.45, ease: EASE_OUT, stagger: 0.08 }, 0.6)

          const exhibits = q('#proyectos .exhibit') as HTMLElement[]

          if (desktop) {
            // Recorrido horizontal fijado: la pared se desplaza, el visitante "camina".
            const track = q('.projects-track')[0] as HTMLElement
            const distance = () => track.scrollWidth - window.innerWidth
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
              },
            })
            exhibits.forEach((ex) => {
              const tl = gsap.timeline({
                scrollTrigger: { trigger: ex, containerAnimation: walk, start: 'left 78%', once: true },
              })
              tl.from(ex.querySelector('.frame'), { opacity: 0, y: -18, duration: 0.5, ease: EASE_OUT })
              lightUp(ex.querySelector('.light'), ex.querySelector('.frame'), tl, 0.18)
              tl.from(ex.querySelector('.label'), { opacity: 0, y: 12, duration: 0.45, ease: EASE_OUT }, 0.3)
            })
          } else {
            exhibits.forEach((ex) => {
              const tl = gsap.timeline({ scrollTrigger: { trigger: ex, start: 'top 75%', once: true } })
              tl.from(ex.querySelector('.frame'), { opacity: 0, y: -14, duration: 0.5, ease: EASE_OUT })
              lightUp(ex.querySelector('.light'), ex.querySelector('.frame'), tl, 0.15)
              tl.from(ex.querySelector('.label'), { opacity: 0, y: 10, duration: 0.4, ease: EASE_OUT }, 0.28)
            })
          }
          gsap.from(q('.projects-intro > *'), {
            opacity: 0,
            y: 18,
            duration: 0.55,
            ease: EASE_OUT,
            stagger: 0.08,
            scrollTrigger: { trigger: '#proyectos', start: 'top 70%', once: true },
          })
        },
      )

      return () => mm.revert()
    },
    { scope },
  )

  // El texto cambia de largo con el idioma y las fuentes cargan tarde: recalcular las medidas.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [lang])
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])
}
