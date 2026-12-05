// Todo el contenido sale de cv-es.html, cv-en.html y PRODUCT.md. No agregar logros que no estén ahí.

export type Lang = 'es' | 'en'
export type Wall = 'cobalt' | 'vermilion' | 'yellow' | 'white'

export interface Work {
  id: string
  title: string
  /** captura de escritorio en public/obras */
  image: string
  /** captura de celular, cuando existe */
  imageMobile?: string
  url?: string
  urlLabel?: string
  published: boolean
  /** colección: IEB o independiente */
  collection: Record<Lang, string>
  medium: Record<Lang, string>
  text: Record<Lang, string>
  tech?: string
}

export const works: Work[] = [
  {
    id: 'queenbee',
    title: 'QueenBee',
    image: 'obras/queenbee.webp',
    imageMobile: 'obras/queenbee-cel.webp',
    url: 'https://queenbee-ieb.com/queenbee',
    urlLabel: 'queenbee-ieb.com',
    published: true,
    tech: 'HTML · CSS · JavaScript · GSAP · ScrollTrigger',
    collection: { es: 'IEB Ingeniería Especializada', en: 'IEB Ingeniería Especializada' },
    medium: { es: 'Página comercial del producto', en: 'Product landing page' },
    text: {
      es: 'Página comercial de QueenBee, un servicio de carga de vehículos eléctricos para edificios que reparte la energía del parqueadero.',
      en: 'Landing page for QueenBee, an EV charging service for residential buildings that shares parking lot power between cars.',
    },
  },
  {
    id: 'checkieb',
    title: 'Checkieb',
    image: 'obras/checkieb.webp',
    imageMobile: 'obras/checkieb-cel.webp',
    url: 'https://serviciosseguros.ieb.co/web_checkieb',
    urlLabel: 'serviciosseguros.ieb.co',
    published: true,
    collection: { es: 'IEB Ingeniería Especializada', en: 'IEB Ingeniería Especializada' },
    medium: { es: 'Sitio de producto · narrativa con scroll', en: 'Product website · scroll storytelling' },
    text: {
      es: 'App de inspección HSEQ sin conexión: carga animada, narrativa con scroll y planes con pago en línea.',
      en: 'Offline-first HSEQ inspection app: animated loader, scroll storytelling and plans with online payment.',
    },
    tech: 'Next.js · React · TypeScript · Tailwind CSS · Three.js · GSAP',
  },
  {
    id: 'runner',
    title: 'IEB Runner',
    image: 'obras/runner.webp',
    imageMobile: 'obras/runner-cel.webp',
    url: 'https://runner.ieb.co/',
    urlLabel: 'runner.ieb.co',
    published: true,
    collection: { es: 'IEB Ingeniería Especializada', en: 'IEB Ingeniería Especializada' },
    medium: { es: 'Capacitación gamificada · juego tipo endless runner', en: 'Gamified training · endless runner game' },
    text: {
      es: 'Capacitación gamificada tipo endless runner, con demo jugable y suscripciones.',
      en: 'Gamified training built as an endless runner game, with a playable demo and subscriptions.',
    },
    tech: 'PHP · PostgreSQL · Bootstrap · jQuery · ePayco',
  },
  {
    id: 'vr',
    title: 'IEB VR',
    image: 'obras/vr.webp',
    imageMobile: 'obras/vr-cel.webp',
    url: 'https://vr.ieb.co/',
    urlLabel: 'vr.ieb.co',
    published: true,
    collection: { es: 'IEB Ingeniería Especializada', en: 'IEB Ingeniería Especializada' },
    medium: { es: 'Catálogo de experiencias de realidad virtual', en: 'Virtual reality experience catalog' },
    text: {
      es: 'Más de 17 experiencias de realidad virtual para formación en seguridad industrial.',
      en: '17+ virtual reality experiences for industrial safety training.',
    },
    tech: 'PHP · PostgreSQL · Bootstrap · jQuery · Lottie · ePayco',
  },
  {
    id: 'torna',
    title: 'Torna',
    image: 'obras/torna.webp',
    imageMobile: 'obras/torna-cel.webp',
    published: false,
    collection: { es: 'Independiente · sin publicar', en: 'Independent · unreleased' },
    medium: { es: 'App web instalable (PWA)', en: 'Installable web app (PWA)' },
    text: {
      es: 'Fidelización para barberías: sellos con QR, premios, agenda, caja y recordatorios por WhatsApp.',
      en: 'Barbershop loyalty app: QR stamp cards, rewards, scheduling and WhatsApp reminders.',
    },
    tech: 'React · TypeScript · Vite · Tailwind CSS · Supabase',
  },
  {
    id: 'berko',
    title: 'BERKO CO.',
    image: 'obras/berko.webp',
    imageMobile: 'obras/berko-cel.webp',
    published: false,
    collection: { es: 'Independiente · sin publicar', en: 'Independent · unreleased' },
    medium: { es: 'Tienda en línea con panel administrador', en: 'Online store with an admin panel' },
    text: {
      es: 'Tienda de ropa con catálogo y panel para gestionar prendas, tallas, stock y ofertas.',
      en: 'Clothing store with a catalog and an admin panel for sizes, stock and discounts.',
    },
    tech: 'Next.js · TypeScript · Tailwind CSS · Supabase · Playwright',
  },
]

export const contact = {
  email: 'cristianjaramillo179@gmail.com',
  phone: '+57 311 763 9253',
  phoneHref: 'tel:+573117639253',
  github: 'github.com/cristja',
  githubHref: 'https://github.com/cristja',
}

const es = {
  htmlTitle: 'Cristian Jaramillo García · Desarrollador Full Stack',
  skip: 'Saltar al contenido',
  exhibition: 'Exposición de obras',
  rooms: { projects: 'Proyectos', career: 'Trayectoria', craft: 'Oficio', guestbook: 'Contacto' },
  roomLabel: (n: number) => `Sala ${n}`,
  langSwitch: 'English',
  langSwitchLabel: 'Ver en inglés',
  role: 'Desarrollador Full Stack',
  intro: 'Trabajo de punta a punta, de la base de datos a la interfaz. Obras construidas en Medellín.',
  figures: [
    { n: '20+', label: 'aplicaciones web construidas' },
    { n: '300', label: 'personas usan la plataforma que mantengo' },
    { n: '4', label: 'sitios de producto en producción' },
  ],
  writeMe: 'Escríbeme',
  openWork: (t: string) => `Ampliar ${t}`,
  visit: 'Visitar el sitio',
  unpublished: 'Sin publicar',
  close: 'Cerrar',
  pendingShot: 'Captura en camino',
  projectsTitle: 'Proyectos',
  projectsIntro: 'Seis obras: cuatro en producción para IEB y dos independientes que aún no salen al público. Ábrelas para verlas de cerca.',
  hint: 'Desplázate para recorrer la sala',
  scrollCue: 'Baja para entrar',
  careerTitle: 'Trayectoria',
  career: [
    {
      when: 'Jun 2025 – hoy',
      what: 'Desarrollador de software',
      where: 'IEB Ingeniería Especializada S.A. · Medellín',
      points: [
        'Desarrollé más de 20 aplicaciones web, internas y para clientes.',
        'Mantengo y amplío la plataforma interna que usan 300 personas.',
        'Construí la página comercial de QueenBee y los sitios de producto de Checkieb, IEB Runner e IEB VR.',
        'Integré la pasarela ePayco para cobrar suscripciones con tarjeta, PSE y efectivo.',
        'Diseño y consumo APIs que conectan las aplicaciones con PostgreSQL.',
        'Aplico SEO y diseño responsive en todos los sitios públicos.',
      ],
    },
    { when: '2024 – 2025', what: 'Tecnólogo en Producción de Multimedia', where: 'SENA', points: [] },
    { when: '2022 – 2023', what: 'Bachiller Técnico en Diseño e Integración de Multimedia', where: 'I.E. La Esperanza', points: [] },
  ],
  tiles: [
    { icon: 'apps', big: '20+', small: 'aplicaciones web, internas y para clientes' },
    { icon: 'users', big: '300', small: 'personas usan la plataforma que mantengo' },
    { icon: 'sites', big: '4', small: 'sitios de producto: QueenBee, Checkieb, Runner, VR' },
    { icon: 'card', big: 'ePayco', small: 'pagos con tarjeta, PSE y efectivo' },
    { icon: 'db', big: 'APIs', small: 'que conectan las aplicaciones con PostgreSQL' },
    { icon: 'seo', big: 'SEO', small: 'y diseño responsive en los sitios públicos' },
  ],
  careerStatement: 'Trabajo de punta a punta, de la base de datos a la interfaz, con JavaScript, React, Next.js, Node.js, PHP y PostgreSQL.',
  selfTaught: 'Desarrollo de software: autodidacta, consolidado en IEB.',
  languagesTitle: 'Idiomas',
  languages: [
    ['Español', 'Nativo'],
    ['Inglés', 'Básico (A2)'],
  ],
  craftTitle: 'Oficio',
  craftIntro: 'Mi formación en multimedia me da criterio visual, y en mis proyectos integro IA y automatizaciones con n8n.',
  stack: [
    { group: 'Frontend', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'SEO'] },
    { group: 'Backend y datos', items: ['Node.js', 'PHP', 'APIs REST', 'PostgreSQL', 'Supabase', 'ePayco'] },
    { group: 'IA y automatización', items: ['Integración de IA', 'n8n'] },
    { group: 'Herramientas', items: ['Git', 'GitHub', 'SVN', 'Vite', 'Playwright'] },
  ],
  howTitle: 'Cómo trabajo',
  how: ['Responsable y puntual', 'Aprendo rápido y por mi cuenta', 'Calma bajo presión', 'Enfocado y en equipo'],
  guestTitle: 'Libro de visitas',
  guestIntro: 'Busco un cargo Full Stack, Frontend o Backend, remoto o híbrido. Abierto a empresas internacionales.',
  copy: 'Copiar correo',
  copied: 'Correo copiado',
  location: 'Medellín, Colombia',
  footer: 'Este portafolio también es una obra: React, TypeScript, Vite y GSAP.',
}

type Copy = typeof es

const en: Copy = {
  htmlTitle: 'Cristian Jaramillo García · Full Stack Developer',
  skip: 'Skip to content',
  exhibition: 'An exhibition of work',
  rooms: { projects: 'Projects', career: 'Career', craft: 'Craft', guestbook: 'Contact' },
  roomLabel: (n: number) => `Room ${n}`,
  langSwitch: 'Español',
  langSwitchLabel: 'Ver en español',
  role: 'Full Stack Developer',
  intro: 'I work end to end, from the database to the interface. Work built in Medellín, Colombia.',
  figures: [
    { n: '20+', label: 'web applications built' },
    { n: '300', label: 'people use the platform I maintain' },
    { n: '4', label: 'product websites in production' },
  ],
  writeMe: 'Write to me',
  openWork: (t: string) => `Enlarge ${t}`,
  visit: 'Visit the site',
  unpublished: 'Unreleased',
  close: 'Close',
  pendingShot: 'Screenshot on its way',
  projectsTitle: 'Projects',
  projectsIntro: 'Six works: four in production for IEB and two independent ones not yet released. Open them to look closer.',
  hint: 'Scroll to walk through the room',
  scrollCue: 'Scroll to step inside',
  careerTitle: 'Career',
  career: [
    {
      when: 'Jun 2025 – now',
      what: 'Software Developer',
      where: 'IEB Ingeniería Especializada S.A. · Medellín',
      points: [
        'Built 20+ web applications for internal teams and external clients.',
        'Maintain and extend the internal platform used by 300 people.',
        'Built the QueenBee landing page and the product websites for Checkieb, IEB Runner and IEB VR.',
        'Integrated the ePayco gateway for online subscription payments.',
        'Design and consume APIs that connect applications to PostgreSQL.',
        'Apply SEO and responsive design across all public websites.',
      ],
    },
    { when: '2024 – 2025', what: 'Technologist Degree in Multimedia Production', where: 'SENA', points: [] },
    { when: '2022 – 2023', what: 'Technical High School Diploma in Multimedia Design', where: 'I.E. La Esperanza', points: [] },
  ],
  tiles: [
    { icon: 'apps', big: '20+', small: 'web apps for internal teams and clients' },
    { icon: 'users', big: '300', small: 'people use the platform I maintain' },
    { icon: 'sites', big: '4', small: 'product sites: QueenBee, Checkieb, Runner, VR' },
    { icon: 'card', big: 'ePayco', small: 'card, PSE and cash payments' },
    { icon: 'db', big: 'APIs', small: 'connecting applications to PostgreSQL' },
    { icon: 'seo', big: 'SEO', small: 'and responsive design on public sites' },
  ],
  careerStatement: 'I work end to end, from the database to the interface, with JavaScript, React, Next.js, Node.js, PHP and PostgreSQL.',
  selfTaught: 'Software development: self-taught, proven at IEB.',
  languagesTitle: 'Languages',
  languages: [
    ['Spanish', 'Native'],
    ['English', 'Basic (A2)'],
  ],
  craftTitle: 'Craft',
  craftIntro: 'My multimedia background gives me an eye for design, and I build AI features and n8n automations.',
  stack: [
    { group: 'Frontend', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'SEO'] },
    { group: 'Backend and data', items: ['Node.js', 'PHP', 'REST APIs', 'PostgreSQL', 'Supabase', 'ePayco'] },
    { group: 'AI and automation', items: ['AI integration', 'n8n'] },
    { group: 'Tools', items: ['Git', 'GitHub', 'SVN', 'Vite', 'Playwright'] },
  ],
  howTitle: 'How I work',
  how: ['Reliable and punctual', 'Fast, self-directed learner', 'Calm under pressure', 'Focused team player'],
  guestTitle: 'Guestbook',
  guestIntro: 'Looking for a Full Stack, Frontend or Backend role, remote or hybrid (UTC−5). Open to international companies.',
  copy: 'Copy email',
  copied: 'Email copied',
  location: 'Medellín, Colombia',
  footer: 'This portfolio is a work too: React, TypeScript, Vite and GSAP.',
}

export const copy: Record<Lang, Copy> = { es, en }
export type { Copy }
