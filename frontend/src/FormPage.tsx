import { useEffect, useRef } from 'react'
import type { Field } from './api'

type Props = {
  imageFolder: string
  fields: Field[]
  current: Field
  onSelect: (key: string) => void
}

export function FormPage({ imageFolder, fields, current, onSelect }: Props) {
  const viewport = useRef<HTMLDivElement>(null)
  const highlight = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const view = viewport.current
    const box = highlight.current
    if (!view || !box) return

    // The form has two columns. Center the one this field is in.
    const columnCenter = current.box_x < 50 ? 0.27 : 0.73
    const isTall = box.offsetHeight + 24 > view.clientHeight
    const space = isTall ? 12 : (view.clientHeight - box.offsetHeight) / 2

    // Some fields sit between the columns. Move right if the end is cut off.
    let left = view.scrollWidth * columnCenter - view.clientWidth / 2
    if (box.offsetWidth < view.clientWidth) {
      const boxEnd = box.offsetLeft + box.offsetWidth
      left = Math.max(left, boxEnd + 8 - view.clientWidth)
    }

    view.scrollTo({
      left,
      top: box.offsetTop - space,
      behavior: 'smooth',
    })
  }, [current.key, current.box_x])

  return (
    <div className="form-viewport" ref={viewport}>
      <div className="form-page">
        <img
          src={`${imageFolder}/page-${current.page}.png`}
          alt={`Official form, page ${current.page}`}
          width={1224}
          height={1584}
        />
        {fields.map((field) => {
          const isCurrent = field.key === current.key
          const filled = isCurrent && field.example
          return (
            <button
              key={field.key}
              ref={isCurrent ? highlight : null}
              className={`hotspot ${isCurrent ? 'highlight' : ''} ${filled ? 'filled' : ''}`}
              aria-label={`${field.item_number} ${field.label}`}
              aria-current={isCurrent ? 'step' : undefined}
              onClick={() => onSelect(field.key)}
              style={{
                left: `${field.box_x}%`,
                top: `${field.box_y}%`,
                width: `${field.box_width}%`,
                height: `${field.box_height}%`,
                alignItems: field.box_height > 5 ? 'start' : 'center',
              }}
            >
              {isCurrent && field.example}
            </button>
          )
        })}
      </div>
    </div>
  )
}
