# Portafolio · La exposición

Portafolio bilingüe (ES/EN) de Cristian Jaramillo García, montado como una exposición de museo. Construido con Vite, React, TypeScript y GSAP (ScrollTrigger).

## Cómo correrlo

```powershell
cd portafolio
npm install        # solo la primera vez
npm run dev        # abre http://localhost:5173
```

Para generar el sitio listo para publicar:

```powershell
npm run build      # crea la carpeta dist/
npm run preview    # revisa dist/ en http://localhost:4173
```

`dist/` es un sitio estático que no necesita servidor. Usa rutas relativas, así que se puede subir tal cual.

## Dónde está cada cosa

- `src/content.ts`: todos los textos en español e inglés, las obras y los datos de contacto. Para cambiar un texto, se cambia solo aquí.
- `src/App.tsx`: las salas (entrada, proyectos, trayectoria, oficio, libro de visitas).
- `src/motion.ts`: todas las animaciones. Con "reducir movimiento" activado en el sistema, no corre ninguna.
- `src/styles.css`: muros, vinilo, marcos, fichas y visor.
- `public/obras/`: capturas de cada obra en WebP. Cada una lleva al lado un `.json` que dice de dónde salió.
- `obras-fuente/`: los PNG originales de las capturas. No se publican.
- `DESIGN.md`: el sistema visual del portafolio.

## Idioma

Al entrar, el sitio usa el idioma del navegador. El botón ES/EN lo cambia y la elección queda guardada. También se puede forzar el idioma con un enlace: `?lang=en` o `?lang=es`.

## Publicación

Cada push a `main` publica el sitio en GitHub Pages con el flujo `.github/workflows/deploy.yml`.
