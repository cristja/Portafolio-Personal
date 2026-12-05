---
name: Portafolio de Cristian Jaramillo García
description: Una exposición de obras recorrida sala por sala, con muros pintados en cuatro colores, títulos en vinilo y obras en marco negro con luz de foco.
colors:
  cobalt: "#2443d6"
  vermilion: "#ef4a23"
  yellow: "#ffd23f"
  white: "#f7f7f4"
  ink: "#121212"
  red: "#c8102e"
  green: "#1e7a4c"
  label-white: "#ffffff"
  on-cobalt-2: "#dfe4fb"
  on-vermilion-2: "#1f0b05"
  on-yellow-2: "#2e2708"
  on-white-2: "#3b3b37"
  canvas-empty: "#222222"
typography:
  vinyl-name:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "min(8.6vw, 13vh, 8.25rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.03em"
    fontVariation: "\"wdth\" 118"
  vinyl-room:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 9vw, 8rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.03em"
    fontVariation: "\"wdth\" 118"
  figure:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 1.4vw, 2.5rem)"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "\"tnum\""
    fontVariation: "\"wdth\" 115"
  headline:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1rem + 1.8vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 112"
  label-title:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "\"wdth\" 110"
  wall-text:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.55vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.35
  body:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.95rem + 0.2vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  floor:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.9rem + 0.7vw, 1.5rem)"
    fontWeight: 800
    fontVariation: "\"wdth\" 108"
  nav:
    fontFamily: "'Archivo Variable', Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
rounded:
  none: "0px"
  device: "18px"
  device-screen: "12px"
spacing:
  page-pad: "clamp(20px, 3.9vw, 56px)"
  directory-h: "64px"
  floor-h: "clamp(64px, 9vh, 90px)"
  room-top: "clamp(96px, 14vh, 160px)"
  room-bottom: "clamp(80px, 12vh, 140px)"
  wall-gap: "clamp(20px, 2.6vw, 44px)"
  frame-mat: "clamp(7px, 0.85vw, 12px)"
  label-pad: "16px 18px 18px"
components:
  frame:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.frame-mat}"
  label:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "{spacing.label-pad}"
    width: "260px"
  label-flag:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.ink}"
    padding: "1px 6px"
  button-white:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-white-hover:
    backgroundColor: "{colors.yellow}"
  button-line:
    textColor: "{colors.label-white}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.label-white}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "48px"
  floor-action:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.ink}"
    typography: "{typography.floor}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  floor-on-light-wall:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.label-white}"
    typography: "{typography.floor}"
    height: "{spacing.floor-h}"
  directory-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.label-white}"
    typography: "{typography.nav}"
    height: "{spacing.directory-h}"
  viewer-close:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "48px"
---

# Design System: Portafolio de Cristian Jaramillo García

## Overview

**Creative North Star: "La Exposición"**

El portafolio es un museo de una sola planta: cada sección es una sala con su muro pintado a sangre, su título rotulado en vinilo y sus obras colgadas. El visitante entra por el muro cobalto, recorre la sala de proyectos, pasa por trayectoria y oficio, y sale por el libro de visitas. La tipografía es material de obra, no decoración: Archivo expandido en 900 ocupa el muro a escala monumental, y todo lo demás (texto de muro, fichas, piso) se subordina a ella.

La densidad es de galería: pocas piezas por muro, aire generoso entre ellas, y la información puntual vive en fichas blancas pegadas junto a cada obra. La profundidad no viene de tarjetas ni de capas de interfaz, sino de la escena física: el marco negro proyecta su sombra sobre el muro y una luz de foco cálida lo ilumina desde arriba. Las esquinas son rectas en todo lo que pertenece a la sala.

El sistema rechaza explícitamente el hero oscuro con saludo, botones y fila de tarjetas (ver el contrato de dirección en `.impeccable/surfaces/portafolio-index-html.md`).

**Key Characteristics:**
- Cuatro muros, cuatro colores planos, más tinta casi negra.
- Una sola familia tipográfica variable; la jerarquía se construye con peso y ancho, no con otra fuente.
- Obras como capturas en marco negro con luz de foco radial.
- Fichas de sala blancas, rectas, con sombra corta.
- Franja de piso al pie de cada muro con el camino a la siguiente sala.
- Movimiento con gramática de montaje: vinilo que se pega, luces que se encienden, obras que se amplían desde su marco.

## Colors

Cuatro pinturas de muro saturadas y planas, una tinta casi negra y un blanco puro reservado al papel de las fichas y a las acciones.

### Primary
- **Azul Cobalto de Entrada** (cobalt): muro de la entrada y del libro de visitas; abre y cierra el recorrido. El texto sobre él es blanco puro, y el texto secundario es un azul lavado (on-cobalt-2). También es el `theme-color` del documento.

### Secondary
- **Bermellón de Sala** (vermilion): muro de la sala de proyectos. Fuera de su muro aparece solo como acento de marcado: la etiqueta "sin publicar" de la ficha (con texto en tinta) y la barra separadora de la lista de oficio sobre el muro blanco.

### Tertiary
- **Amarillo de Señalética** (yellow): muro de la sala de trayectoria. Fuera de su muro es el color de la selección de texto, del enlace de salto y del hover del botón blanco.

### Accents
- **Rojo Bauhaus** (red) y **Verde de Taller** (green): acentos, nunca muros. Aparecen en piezas de las antesalas Bauhaus, en los bloques de logros de trayectoria (alternando con tinta), en los pictogramas de la línea de tiempo (verde), en las estrellas de la cinta de oficio y en el pictograma de una ficha de oficio al pasar el mouse (verde). Sobre ellos el texto pequeño es blanco tibio (≥4.6:1) y las cifras grandes amarillo (≥3.6:1, texto grande). El rojo es más profundo que el bermellón para que no se confundan; ninguno de los dos codifica significado por sí solo.

### Neutral
- **Blanco de Galería** (white): muro de la sala de oficio; también el fondo de la barra de desplazamiento. Es un blanco tibio, distinto del papel de las fichas.
- **Blanco de Papel** (label-white): fichas de sala, botón blanco, acción del piso, botón de cerrar del visor, y el texto sobre cobalto y sobre tinta.
- **Tinta** (ink): marcos de las obras, texto sobre los muros claros, fondo de la página entre muros, directorio al hacer scroll y piso de los muros amarillo y blanco.
- **Texto secundario por muro** (on-cobalt-2, on-vermilion-2, on-yellow-2, on-white-2): cada muro trae su propio tono para el texto de muro y los metadatos, derivado del color del muro, nunca un gris genérico. El de muro blanco (on-white-2) es también el gris de los metadatos de las fichas.
- **Lienzo vacío** (canvas-empty): fondo del lienzo mientras carga la captura; la obra sin captura se muestra como rayado diagonal en dos tintas oscuras.

### Named Rules
**The Four Walls Rule.** Hay exactamente cuatro colores de muro: cobalto, bermellón, amarillo y blanco. Una sala nueva repite uno de ellos; nunca se agrega un quinto, ni un degradado de muro, ni un tinte intermedio. El rojo y el verde son acentos: viven en piezas y fichas, nunca pintan un muro.

**The Wall Carries Its Ink Rule.** Cada muro define su par de texto (principal y secundario) y su color de foco. Cobalto lleva blanco; bermellón, amarillo y blanco llevan tinta. El anillo de foco toma siempre el color del texto del muro donde está.

## Typography

**Display Font:** Archivo Variable con eje de ancho (con Archivo, system-ui, sans-serif), autoalojada vía `@fontsource-variable/archivo` (archivo `wdth.css`).
**Body Font:** la misma Archivo Variable.

**Character:** una sola familia grotesca que va del vinilo expandido y negrísimo de los títulos al texto de muro de peso medio; el eje de ancho hace el trabajo que en otros sistemas haría una segunda fuente. `font-synthesis` está desactivado: no hay negritas ni itálicas falsas.

### Hierarchy
- **Vinilo de nombre** (900, ancho 118%, min(8.6vw, 13vh, 8.25rem), interlineado 0.86, -0.03em): el nombre en tres líneas en la entrada. En pantallas estrechas sube a min(17vw, 6rem).
- **Vinilo de sala** (900, ancho 118%, clamp(2.6rem, 9vw, 8rem), 0.86, -0.03em): el título de cada sala, con `text-wrap: balance`.
- **Cifras** (900, ancho 115%, clamp(1.75rem, 2.5rem), 1, numerales tabulares): las tres cifras de la entrada y el cargo principal de la trayectoria (900, ancho 115%, hasta 3rem).
- **Titular** (800, ancho 108–112%, -0.02em): elementos de la línea de tiempo (hasta 1.875rem) y la lista de tecnologías del oficio (hasta 2.75rem).
- **Título de ficha** (800, ancho 110%, 1.5rem, 1.05, -0.01em): nombre de la obra en la ficha; sube a 1.875rem en el visor.
- **Texto de muro** (500, clamp(1.125rem, 1.5rem), 1.35, máx. 38ch): textos introductorios de cada sala, en el color secundario del muro.
- **Cuerpo** (400, clamp(1rem, 1.125rem), 1.5): texto corrido y puntos de la trayectoria.
- **Ficha** (400, 0.9375rem, 1.4): cuerpo de las fichas; técnica en itálica real y metadatos a 0.8125rem.
- **Piso** (800, ancho 108%, clamp(1.0625rem, 1.5rem)): la franja de piso que lleva a la siguiente sala.
- **Directorio** (600, 0.9375rem): las salas en el encabezado fijo.

### Named Rules
**The Vinyl Rule.** Los títulos de sala se escriben en vinilo: Archivo 900, ancho 118%, interlineado 0.86, -0.03em, en el color de texto del muro. El texto real queda para lectores de pantalla y las letras sueltas existen solo para la animación; las palabras nunca se parten.

**The One Family Rule.** Toda la jerarquía sale de Archivo Variable moviendo peso (400–900) y ancho (100–118%). No se introduce una segunda familia ni una fuente del sistema como display.

## Layout

Cada sala es un muro a sangre de ancho completo; el contenido se ordena dentro de un contenedor de 1320px con margen lateral fluido (page-pad) y un relleno vertical alto (room-top, room-bottom) que da aire de galería. Entre muros la página es tinta.

- **Entrada:** ocupa al menos 100svh, en tres filas: cabecera (nombre a la izquierda; cargo, introducción y cifras alineados a la derecha), muro de obras en una rejilla 31/15/19/13 alineada abajo, y piso. Por debajo de 900px, la cabecera pasa a una columna y las obras a dos columnas con la grande a lo ancho.
- **Sala de proyectos:** en escritorio con movimiento permitido (≥1024px de ancho y ≥620px de alto) la sala se fija a 100vh y la pared se desplaza en horizontal con el scroll. En cualquier otro caso es una columna vertical de exhibiciones (obra + ficha de 280px; una columna por debajo de 900px). El CSS y `motion.ts` usan la misma condición.
- **Trayectoria:** lista con filete superior de 3px en tinta y separadores de 1px; columna de fechas de 9–15rem y puntos en dos columnas (una en móvil).
- **Oficio:** dos columnas de grupos, cada uno con filete superior de 3px.
- **Directorio:** encabezado fijo de 64px (100px en dos filas por debajo de 900px, donde los números de sala se ocultan y la navegación se desplaza en horizontal). Transparente sobre la entrada; tinta sólida al hacer scroll.
- **Piso:** franja de 64–90px al pie del muro, a todo lo ancho.
- **Puntos de corte observados:** 480px, 560px, 900px, 1024px (+620px de alto) y 1100px (visor).

## Elevation & Depth

La profundidad es escenográfica, no de interfaz: los objetos colgados (marcos y fichas) proyectan sombras suaves sobre el muro, y una luz de foco radial cálida ilumina cada obra desde arriba. Los muros son planos. La luz se mezcla con `soft-light` en los muros claros y con `screen` en cobalto, para que siga leyéndose como luz sobre pintura saturada.

### Shadow Vocabulary
- **Sombra de marco** (`box-shadow: 0 2px 3px rgba(0,0,0,0.3), 0 34px 44px -22px rgba(0,0,0,var(--shadow-a))`, con --shadow-a en 0.55): la obra colgada. La opacidad de la sombra larga es animable: sube de 0.15 a 0.55 cuando la obra se enciende.
- **Sombra de ficha** (`box-shadow: 0 1px 2px rgba(0,0,0,0.18), 0 10px 18px -12px rgba(0,0,0,0.35)`): papel pegado al muro, más pegado que el marco.
- **Sombra de obra en el visor** (`box-shadow: 0 40px 60px -30px rgba(0,0,0,0.9)`): la obra ampliada sobre la sala oscurecida.
- **Sombra de directorio** (`box-shadow: 0 6px 18px -10px rgba(0,0,0,0.6)`): solo cuando el directorio se vuelve sólido.

### Named Rules
**The Spotlight Rule.** Toda obra lleva su luz de foco: un degradado radial cálido (rgba(255,252,240,…)) sobre el muro, por encima del marco. Es el único degradado del sistema sobre los muros.

**The Dim The Room Rule.** Elegir una obra (hover con puntero fino, o foco de teclado en la entrada) atenúa las demás obras de la sala a brightness(0.62) saturate(0.75) en 250ms.

## Shapes

Esquinas rectas en todo lo que pertenece a la sala: marcos, lienzos, fichas, botones, piso, directorio, selector de idioma. Los bordes son filetes de tinta (3px para encabezar grupos, 1px para separar filas) o un trazo de 2px en currentColor (botón de línea, idioma activo). La única curvatura es la maqueta del celular en el visor (18px el cuerpo, 12px la pantalla), porque representa un objeto físico. Los iconos son trazos SVG de 2.2px con terminaciones cuadradas y uniones en inglete, a juego con las esquinas rectas.

## Components

### Buttons
Rectos, gruesos y de presión corta.
- **Shape:** esquinas rectas (0px), alto 52px (48px para el de tinta), borde de 2px.
- **Blanco:** papel blanco con texto en tinta, 800, 1.0625rem; hover a amarillo. Es la acción principal del libro de visitas.
- **De línea:** transparente con borde de 2px en currentColor y texto blanco, sobre cobalto; hover con velo blanco al 10%.
- **Tinta:** fondo tinta con texto blanco, dentro de la ficha del visor ("visitar el sitio"); hover a #2a2a2a.
- **Press:** todos escalan a 0.97 en 160ms con ease-out. Los hover solo se aplican con `(hover: hover) and (pointer: fine)`.

### Obra (signature)
La captura colgada.
- **Marco:** botón en tinta con paspartú de 7–12px; lienzo 16:10 con la captura alineada arriba.
- **Luz:** span de luz de foco, 150% del tamaño de la obra, centrado y desplazado hacia arriba.
- **Hover:** la captura escala a 1.025 en 500ms; el resto de la sala se atenúa.
- **Press:** escala 0.98.
- **Sin captura:** rayado diagonal oscuro con el título en 900 y el aviso de captura pendiente.

### Ficha de sala (signature)
- **Corner Style:** recta.
- **Background:** blanco de papel, texto en tinta.
- **Shadow Strategy:** sombra de ficha (ver Elevation & Depth).
- **Internal Padding:** 16px 18px 18px; ancho 260px (220px compacta, 300px en el visor).
- **Contenido:** título, técnica en itálica, texto, colección o la etiqueta bermellón "sin publicar", tecnologías y enlace subrayado de 2px con flecha diagonal.

### Piso
La franja inferior de cada muro, con el camino a la siguiente sala y, en la entrada, la acción "Escríbeme".
- **Color:** sobre cobalto es el propio muro oscurecido (mezcla del muro al 74% con negro); sobre amarillo y blanco es tinta con texto blanco. La sala de proyectos no lleva piso.
- **Enlace de sala:** subrayado de 3px al hover.
- **Acción:** bloque blanco con texto en tinta, flecha que avanza 3px al hover, presión a 0.97.

### Navigation
- **Directorio:** nombre de la exposición a la izquierda, salas numeradas y selector ES/EN a la derecha. Sala actual subrayada (2px, desplazamiento 6px) y marcada con `aria-current="location"`. Blanco sobre transparente en la entrada; tinta sólida al hacer scroll.
- **Idioma:** botón único que alterna ES/EN; el idioma activo lleva un recuadro de 2px en currentColor. El idioma se toma de `?lang=`, luego de localStorage, luego del navegador.

### Visor (signature)
- **Apertura:** la obra se amplía desde su propio marco (FLIP con origen 0 0, 0.5s expo.out) mientras la sala se oscurece a rgba(10,10,10,0.9) en 0.4s; maqueta de celular y ficha entran después con un escalonado de 0.05s.
- **Cierre:** Esc, el botón blanco de cerrar o un clic fuera de la obra la devuelven a su marco (0.32s power3.inOut) y el foco vuelve al marco.
- **Diálogo:** modal con trampa de foco y bloqueo de scroll que compensa el ancho de la barra.

### Movimiento
Gramática de montaje definida en `src/motion.ts` con GSAP y ScrollTrigger:
- **Vinilo:** cada letra se pega una sola vez: desde opacidad 0, -18% en Y, escala 1.08 y giro aleatorio de ±5°, 0.5s expo.out, escalonado de 0.03s.
- **Encendido:** la luz pasa de 0 a 1 y la sombra del marco de 0.15 a 0.55 en 0.6s power2.out.
- **Montaje de sala:** obras, luces y fichas entran en una sola línea de tiempo por sala, cada una una vez.
- **Tira de vinilo:** grupos del oficio y el correo del libro de visitas se descubren de izquierda a derecha con clip-path (0.7–0.8s power3.inOut).
- **Recorrido horizontal:** la sala de proyectos se fija y se desplaza con scrub 0.6, solo en escritorio.
- **Movimiento reducido:** con `prefers-reduced-motion: reduce` no corre ninguna animación GSAP; todo está visible y encendido desde el CSS, el scroll suave se apaga y la sala de proyectos vuelve a columna. El visor solo hace un fundido de 0.2s.

## Do's and Don'ts

### Do:
- **Do** pintar cada sala nueva con uno de los cuatro muros (cobalto, bermellón, amarillo, blanco) y su par de texto propio.
- **Do** titular cada sala en vinilo: Archivo 900, ancho 118%, interlineado 0.86, -0.03em.
- **Do** colgar cada obra en marco de tinta con su luz de foco y una ficha blanca recta junto a ella.
- **Do** cerrar cada muro con su franja de piso hacia la siguiente sala: muro oscurecido sobre cobalto, tinta sobre amarillo y blanco.
- **Do** abrir las obras desde su propio marco y devolverlas a él al cerrar.
- **Do** escribir cada animación nueva dentro de `gsap.matchMedia` con la condición `(prefers-reduced-motion: no-preference)`, y dejar el estado final visible en el CSS.
- **Do** limitar los hover a `(hover: hover) and (pointer: fine)` y dar a todo lo pulsable una presión de 0.97–0.98 en 160ms.
- **Do** mantener cada texto en ES y EN desde `content.ts`.

### Don't:
- **Don't** agregar un quinto color de muro ni pintar un muro con degradado.
- **Don't** introducir una segunda familia tipográfica ni una fuente del sistema como display.
- **Don't** redondear esquinas de marcos, fichas, botones o pisos; la curvatura queda solo para objetos representados como el celular.
- **Don't** convertir las obras en una fila de tarjetas con sombra y borde redondeado.
- **Don't** repetir una animación de entrada al volver a pasar por una sala: el vinilo se pega una vez.
