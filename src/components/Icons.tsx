import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siSubversion,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons'
import {
  AppWindow,
  Braces,
  CreditCard,
  Database,
  Drama,
  GraduationCap,
  MonitorSmartphone,
  Search,
  School,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react'

/** Logos de marca (simple-icons, CC0) para las tecnologías que los tienen. */
const brands: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  'Next.js': siNextdotjs,
  'Tailwind CSS': siTailwindcss,
  HTML5: siHtml5,
  CSS3: siCss,
  'Node.js': siNodedotjs,
  PHP: siPhp,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  n8n: siN8n,
  Git: siGit,
  GitHub: siGithub,
  SVN: siSubversion,
  Vite: siVite,
}

/** Pictogramas de señalética para lo que no tiene logo propio. */
const pictos: Record<string, LucideIcon> = {
  SEO: Search,
  'APIs REST': Braces,
  'REST APIs': Braces,
  ePayco: CreditCard,
  'Integración de IA': Sparkles,
  'AI integration': Sparkles,
  Playwright: Drama,
}

export function TechMark({ name }: { name: string }) {
  const brand = brands[name]
  if (brand)
    return (
      <svg className="tech-mark" viewBox="0 0 24 24" aria-hidden="true" style={{ ['--brand' as string]: `#${brand.hex}` }}>
        <path d={brand.path} />
      </svg>
    )
  const Picto = pictos[name]
  if (Picto) return <Picto className="tech-mark tech-mark--picto" aria-hidden="true" strokeWidth={2.2} />
  return (
    <span className="tech-mark tech-mark--mono" aria-hidden="true">
      {name.slice(0, 2)}
    </span>
  )
}

const tileIcons: Record<string, LucideIcon> = {
  apps: AppWindow,
  users: Users,
  sites: MonitorSmartphone,
  card: CreditCard,
  db: Database,
  seo: Search,
  school: School,
  cap: GraduationCap,
}

export function Picto({ name, className = '' }: { name: string; className?: string }) {
  const I = tileIcons[name] ?? AppWindow
  return <I className={`picto ${className}`} aria-hidden="true" strokeWidth={2} />
}
