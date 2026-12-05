import type { CSSProperties, ReactNode } from 'react'

/*
 * Escenarios Bauhaus: antes de cada sala, una composición geométrica se arma sobre el muro
 * y la cámara entra en su figura principal, que se vuelve el muro de la sala siguiente.
 *
 * Lienzo de 1600×1000 recortado al viewport (como un SVG "slice"). Cada pieza lleva
 * data-a con su forma de llegar (x, y, pop, drop, draw, slide, spin) y, si hace falta,
 * data-o (origen) o data-from ("x,y"). data-orbit hace que gire alrededor de la figura.
 */

type Shape = 'circle' | 'square' | 'triangle'

type Target = {
  shape: Shape
  color: string
  /** Centro interior de la figura (donde se escribe el letrero), en unidades del lienzo. */
  cx: number
  cy: number
  /** Ancho de la figura y radio del círculo inscrito, en unidades del lienzo. */
  w: number
  r: number
  /** Dónde cae ese centro dentro de la caja de la figura (0–1). */
  oy: number
  /** Giro con el que llega. */
  rot?: number
  /** Distancia desde la que sube, en unidades del lienzo (el sol sobre el horizonte). */
  rise?: number
}

const C = { ink: 'var(--ink)', white: 'var(--white)', yellow: 'var(--yellow)', red: 'var(--vermilion)', blue: 'var(--cobalt)', crimson: 'var(--red)', green: 'var(--green)' }

export type Variant = 'entrance' | 'grid' | 'triangles' | 'sunset'

const targets: Record<Variant, Target> = {
  entrance: { shape: 'circle', color: C.red, cx: 860, cy: 470, w: 380, r: 190, oy: 0.5 },
  grid: { shape: 'square', color: C.yellow, cx: 820, cy: 500, w: 360, r: 180, oy: 0.5, rot: -45 },
  // Triángulo isósceles de base = altura: el círculo inscrito mide 0.309·w y su centro cae al 69.1 %.
  triangles: { shape: 'triangle', color: C.white, cx: 800, cy: 560, w: 480, r: 148, oy: 0.691 },
  sunset: { shape: 'circle', color: C.blue, cx: 800, cy: 540, w: 520, r: 260, oy: 0.5, rise: 420 },
}

const pieces: Record<Variant, ReactNode> = {
  entrance: (
    <>
      <path data-a="pop" data-o="0% 0%" d="M0 0H330A330 330 0 0 1 0 330Z" fill={C.ink} />
      <path data-a="y" d="M120 1000A300 300 0 0 1 720 1000Z" fill={C.yellow} />
      <rect data-a="y" data-o="50% 0%" x="1240" y="110" width="30" height="580" fill={C.white} />
      <rect data-a="x" x="170" y="640" width="640" height="34" fill={C.ink} />
      <circle data-a="drop" cx="1120" cy="230" r="46" fill={C.yellow} />
      <rect data-a="x" x="380" y="250" width="380" height="22" fill={C.crimson} transform="rotate(-28 380 261)" />
      <path data-a="slide" data-from="160,0" d="M1600 360V640A140 140 0 0 1 1600 360Z" fill={C.red} />
      <circle data-a="draw" cx="1340" cy="770" r="110" fill="none" stroke={C.green} strokeWidth="22" pathLength={1} />
      <path data-a="draw" data-orbit="160" d="M615 470A245 245 0 0 1 1105 470" fill="none" stroke={C.yellow} strokeWidth="14" pathLength={1} />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} data-a="pop" cx={1010 + i * 42} cy="880" r="9" fill={C.white} />
      ))}
    </>
  ),
  // Sala 2 · Trayectoria: una retícula de cuadros, como un calendario de años.
  grid: (
    <>
      {[
        [140, 160, C.ink],
        [260, 160, C.white],
        [380, 160, C.crimson],
        [140, 280, C.blue],
        [380, 280, C.white],
        [140, 400, C.green],
        [260, 400, C.yellow],
        [380, 400, C.ink],
        [260, 520, C.white],
      ].map(([x, y, f], i) => (
        <rect key={i} data-a="pop" x={x as number} y={y as number} width="96" height="96" fill={f as string} />
      ))}
      <rect data-a="slide" data-from="0,260" x="1180" y="560" width="440" height="440" fill={C.ink} />
      <rect data-a="draw" x="1080" y="140" width="300" height="300" fill="none" stroke={C.white} strokeWidth="18" pathLength={1} />
      <rect data-a="y" data-o="50% 0%" x="560" y="0" width="34" height="1000" fill={C.blue} />
      <rect data-a="x" x="0" y="760" width="1180" height="26" fill={C.ink} />
      <rect data-a="spin" x="1450" y="220" width="70" height="70" fill={C.yellow} />
      <rect data-a="spin" x="1000" y="800" width="54" height="54" fill={C.green} />
      <rect data-a="draw" data-orbit="-90" x="580" y="260" width="480" height="480" fill="none" stroke={C.ink} strokeWidth="6" pathLength={1} />
    </>
  ),
  // Sala 3 · Oficio: triángulos y arcos, como reglas y compases de taller.
  triangles: (
    <>
      <path data-a="slide" data-from="-300,0" d="M0 220L420 1000H0Z" fill={C.ink} />
      {[150, 220, 290].map((r, i) => (
        <path
          key={r}
          data-a="draw"
          d={`M${1600 - r} 0A${r} ${r} 0 0 0 1600 ${r}`}
          fill="none"
          stroke={[C.blue, C.crimson, C.green][i]}
          strokeWidth="26"
          pathLength={1}
        />
      ))}
      <path data-a="spin" d="M1180 640L1300 860H1060Z" fill={C.red} />
      <path data-a="spin" d="M440 120L520 260H360Z" fill={C.green} />
      <path data-a="draw" data-orbit="120" d="M520 560A280 280 0 0 1 1080 560" fill="none" stroke={C.ink} strokeWidth="10" pathLength={1} />
      <rect data-a="x" x="620" y="900" width="900" height="22" fill={C.ink} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} data-a="pop" cx={700 + i * 40} cy="160" r="8" fill={C.ink} />
      ))}
    </>
  ),
  // Contacto: un sol que sale sobre el horizonte.
  sunset: (
    <>
      <rect data-a="x" data-o="50% 50%" x="0" y="700" width="1600" height="10" fill={C.ink} />
      {[
        [740, 26, C.crimson],
        [790, 20, C.yellow],
        [834, 14, C.green],
        [872, 10, C.yellow],
      ].map(([y, h, f], i) => (
        <rect key={i} data-a="x" data-o={i % 2 ? '100% 50%' : '0% 50%'} x="0" y={y as number} width="1600" height={h as number} fill={f as string} />
      ))}
      <path data-a="pop" data-o="100% 0%" d="M1600 0V300A300 300 0 0 1 1300 0Z" fill={C.yellow} />
      <circle data-a="draw" data-orbit="-140" cx="800" cy="540" r="340" fill="none" stroke={C.red} strokeWidth="8" pathLength={1} />
      {[
        [210, 180],
        [330, 120],
        [450, 210],
        [1130, 140],
        [1220, 230],
      ].map(([x, y], i) => (
        <circle key={i} data-a="pop" cx={x} cy={y} r="9" fill={i % 2 ? C.green : C.ink} />
      ))}
    </>
  ),
}

type Props = { variant: Variant; n?: string; name: string }

export function BauhausStage({ variant, n, name }: Props) {
  const t = targets[variant]
  const style = {
    '--cx': t.cx,
    '--cy': t.cy,
    '--w': t.w,
    '--oy': t.oy,
    '--tc': t.color,
  } as CSSProperties
  return (
    <div
      className="bh-stage"
      style={style}
      data-cx={t.cx}
      data-cy={t.cy}
      data-r={t.r}
      data-rot={t.rot ?? 0}
      data-rise={t.rise ?? 0}
      aria-hidden="true"
    >
      <svg className="bh-layer" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
        {pieces[variant]}
      </svg>
      <div className={`bh-target bh-target--${t.shape}`} />
      <div className="bh-room">
        <div className={`bh-sign${t.color === C.blue ? ' bh-sign--light' : ''}`}>
          {n ? <span className="bh-sign-n">{n}</span> : null}
          <span className="bh-sign-name">{name}</span>
          <span className="bh-sign-arrow">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  )
}
