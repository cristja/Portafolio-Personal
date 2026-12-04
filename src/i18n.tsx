import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { copy, type Copy, type Lang } from './content'

interface LangState {
  lang: Lang
  t: Copy
  setLang: (l: Lang) => void
}

const LangContext = createContext<LangState | null>(null)

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(location.search).get('lang')
  if (fromUrl === 'es' || fromUrl === 'en') return fromUrl
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    /* almacenamiento bloqueado: se sigue con el idioma del navegador */
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = copy[lang].htmlTitle
  }, [lang])

  const value = useMemo<LangState>(
    () => ({
      lang,
      t: copy[lang],
      setLang: (l) => {
        setLangState(l)
        try {
          localStorage.setItem('lang', l)
        } catch {
          /* sin almacenamiento, el cambio vale solo para esta visita */
        }
      },
    }),
    [lang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang fuera de LangProvider')
  return ctx
}
