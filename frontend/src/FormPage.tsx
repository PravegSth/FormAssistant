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

    // Show the end of the field if it fits, but always show its start.
    const boxEnd = box.offsetLeft + box.offsetWidth
    let left = view.scrollWidth * columnCenter - view.clientWidth / 2
    left = Math.max(left, boxEnd + 8 - view.clientWidth)
    left = Math.min(left, box.offsetLeft - 8)

    view.scrollTo({
      left,
      top: box.offsetTop - space,
      behavior: 'smooth',
    })
  }, [current.key, current.box_x])

  // Pinch with two fingers to zoom only the form.
  useEffect(() => {
    const view = viewport.current
    const page = view?.firstElementChild as HTMLElement | null
    if (!view || !page) return

    let last: { gap: number; x: number; y: number } | null = null

    const measure = ([a, b]: TouchList) => {
      const edge = view.getBoundingClientRect()
      return {
        gap: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
        x: (a.clientX + b.clientX) / 2 - edge.left,
        y: (a.clientY + b.clientY) / 2 - edge.top,
      }
    }

    const start = (event: TouchEvent) => {
      last = event.touches.length === 2 ? measure(event.touches) : null
    }

    const move = (event: TouchEvent) => {
      if (!last || event.touches.length !== 2) return
      event.preventDefault()

      const now = measure(event.touches)
      const before = page.offsetWidth
      const wanted = (before * now.gap) / last.gap
      const width = Math.min(
        Math.max(wanted, view.clientWidth),
        view.clientWidth * 4.5,
      )
      const scale = width / before

      // Keep the same part of the form between the fingers.
      const left = (view.scrollLeft + last.x) * scale - now.x
      const top = (view.scrollTop + last.y) * scale - now.y
      page.style.width = `${(width / view.clientWidth) * 100}%`
      view.scrollTo(left, top)
      last = now
    }

    view.addEventListener('touchstart', start)
    view.addEventListener('touchend', start)
    view.addEventListener('touchmove', move, { passive: false })
    return () => {
      view.removeEventListener('touchstart', start)
      view.removeEventListener('touchend', start)
      view.removeEventListener('touchmove', move)
    }
  }, [])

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
