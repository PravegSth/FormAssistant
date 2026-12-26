import { useEffect, useRef } from 'react'
import type { Field } from './api'

type Props = { imageFolder: string; field: Field }

export function FormPage({ imageFolder, field }: Props) {
  const highlight = useRef<HTMLDivElement>(null)

  useEffect(() => {
    highlight.current?.scrollIntoView({
      block: 'center',
      inline: 'center',
      behavior: 'smooth',
    })
  }, [field.key])

  return (
    <div className="form-viewport">
      <div className="form-page">
        <img
          src={`${imageFolder}/page-${field.page}.png`}
          alt={`Official form, page ${field.page}`}
          width={1224}
          height={1584}
        />
        <div
          ref={highlight}
          className={field.example ? 'highlight filled' : 'highlight'}
          style={{
            left: `${field.box_x}%`,
            top: `${field.box_y}%`,
            width: `${field.box_width}%`,
            height: `${field.box_height}%`,
          }}
        >
          {field.example}
        </div>
      </div>
    </div>
  )
}
