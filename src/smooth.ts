import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/*
 * Scroll suave con Lenis, sincronizado con ScrollTrigger en el mismo reloj de GSAP.
 * Solo existe cuando el sistema permite movimiento; si no, el scroll es el nativo.
 */

let lenis: Lenis | null = null

export function startSmooth() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  lenis = new Lenis({ autoRaf: false, lerp: 0.11, anchors: { offset: 0 } })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
}

function raf(time: number) {
  lenis?.raf(time * 1000)
}

export function stopSmooth() {
  if (!lenis) return
  gsap.ticker.remove(raf)
  lenis.destroy()
  lenis = null
}

/** El visor bloquea el scroll mientras está abierto. */
export const pauseSmooth = () => lenis?.stop()
export const resumeSmooth = () => lenis?.start()
