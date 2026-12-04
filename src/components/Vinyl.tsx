import { Fragment, type ElementType } from 'react'

interface Props {
  /** cada línea es una tira de vinilo; las palabras no se parten */
  lines: string[]
  as?: ElementType
  className?: string
  id?: string
}

/**
 * Título en vinilo: el texto real queda para lectores de pantalla y buscadores,
 * las letras sueltas son solo para la animación de "pegado" letra por letra.
 */
export function Vinyl({ lines, as: Tag = 'h2', className = '', id }: Props) {
  const label = lines.join(' ')
  return (
    <Tag className={`vinyl ${className}`} id={id}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="vinyl-lines">
        {lines.map((line, li) => (
          <span className="vinyl-line" key={li}>
            {line.split(' ').map((word, wi, words) => (
              <Fragment key={wi}>
                <span className="vinyl-word">
                  {Array.from(word).map((ch, ci) => (
                    <span className="vinyl-ch" key={ci}>
                      {ch}
                    </span>
                  ))}
                </span>
                {wi < words.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  )
}
