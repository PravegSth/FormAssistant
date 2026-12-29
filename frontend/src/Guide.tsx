import { useEffect, useRef, useState } from 'react'
import type { FormGuide } from './api'
import { FormPage } from './FormPage'

export function Guide({ form }: { form: FormGuide }) {
  const steps = form.sections.flatMap((section) =>
    section.fields.map((field) => ({ section, field })),
  )
  const pages = [...new Set(steps.map((step) => step.field.page))]
  const last = steps.length - 1

  const [index, setIndex] = useState(() => {
    const key = window.location.hash.slice(1)
    return Math.max(0, steps.findIndex((step) => step.field.key === key))
  })
  const { section, field } = steps[index]
  const pageRow = useRef<HTMLElement>(null)

  // On phones the page buttons scroll sideways. Keep the current one in view.
  useEffect(() => {
    const row = pageRow.current
    const button = row?.querySelector<HTMLElement>('[aria-current]')
    if (!row || !button) return
    row.scrollTo({
      left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2,
      behavior: 'smooth',
    })
  }, [field.page])

  useEffect(() => {
    window.history.replaceState(null, '', `#${field.key}`)
  }, [field.key])

  useEffect(() => {
    function onHashChange() {
      const key = window.location.hash.slice(1)
      const found = steps.findIndex((step) => step.field.key === key)
      if (found >= 0) setIndex(found)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [steps])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, last))
      if (event.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [last])

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="/">
          FormAssistant
        </a>
        <span>Form {form.code.toUpperCase()} guide (preview)</span>
        <span className="step-count">
          Step {index + 1} of {steps.length}
        </span>
        <progress value={index + 1} max={steps.length} aria-label="Progress" />
      </header>

      <main className="guide">
        <div className="form-column">
          <nav className="pages" ref={pageRow} aria-label="Form pages">
            <span>Page</span>
            {pages.map((page) => (
              <button
                key={page}
                aria-label={`Page ${page}`}
                aria-current={page === field.page ? 'page' : undefined}
                onClick={() =>
                  setIndex(steps.findIndex((step) => step.field.page === page))
                }
              >
                {page}
              </button>
            ))}
          </nav>
          <FormPage
            imageFolder={`/forms/${form.code}/${form.edition_date}`}
            fields={steps
              .map((step) => step.field)
              .filter((other) => other.page === field.page)}
            current={field}
            onSelect={(key) =>
              setIndex(steps.findIndex((step) => step.field.key === key))
            }
          />
          <p className="zoom-hint">Pinch the form to zoom in.</p>
        </div>

        <section className="panel">
          <div className="panel-body" key={field.key}>
            <p className="part">{section.title}</p>
            <h1>
              <span className="item">{field.item_number}</span> {field.label}
            </h1>

            <h2>What it's asking</h2>
            <p>{field.meaning}</p>

            {field.options.length > 0 && (
              <ul className="options">
                {field.options.map((option) => (
                  <li key={option.label}>
                    <strong>{option.label}</strong>
                    <br />
                    {option.text}
                  </li>
                ))}
              </ul>
            )}

            {field.note && (
              <div className="note">
                <h2>Good to know</h2>
                <p>{field.note}</p>
              </div>
            )}

            {field.example && (
              <div className="example">
                <h2>Example</h2>
                <p className="example-value">{field.example}</p>
                <small>Example only, use your own information.</small>
              </div>
            )}

            <h2>Where to find it</h2>
            <p>{field.where_to_find}</p>

            <details>
              <summary>Why do they ask this?</summary>
              <p>{field.why_asked}</p>
            </details>
            <details>
              <summary>Who can I ask?</summary>
              <p>{field.who_to_ask}</p>
            </details>

            <p className="source">
              <a href={field.source_url} target="_blank" rel="noreferrer">
                Official source
              </a>{' '}
              · Form edition {form.edition_date} · Reviewed{' '}
              {field.last_reviewed}
            </p>
          </div>

          <nav>
            <button disabled={index === 0} onClick={() => setIndex(index - 1)}>
              Previous
            </button>
            <button
              className="primary"
              disabled={index === last}
              onClick={() => setIndex(index + 1)}
            >
              Next
            </button>
          </nav>
        </section>
      </main>

      <footer>
        Educational information only, not legal advice.
        <span className="footer-more">
          {' '}
          Not affiliated with USCIS or any government agency.
        </span>
      </footer>
    </div>
  )
}
