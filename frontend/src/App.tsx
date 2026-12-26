import { useEffect, useState } from 'react'
import { getForm, type FormGuide } from './api'
import { FormPage } from './FormPage'
import './App.css'

function App() {
  const [form, setForm] = useState<FormGuide | null>(null)
  const [failed, setFailed] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    getForm('i-765')
      .then(setForm)
      .catch(() => setFailed(true))
  }, [])

  if (failed) return <p role="alert">Sorry, the guide couldn't be loaded.</p>
  if (!form) return <p>Loading the guide...</p>

  const steps = form.sections.flatMap((section) =>
    section.fields.map((field) => ({ section, field })),
  )
  const { section, field } = steps[index]

  return (
    <main className="guide">
      <FormPage
        imageFolder={`/forms/${form.code}/${form.edition_date}`}
        field={field}
      />

      <aside className="panel">
        <p>
          {section.title} (preview: step {index + 1} of {steps.length})
        </p>
        <h1>
          {field.item_number} {field.label}
        </h1>

        <h2>What it's asking</h2>
        <p>{field.meaning}</p>
        <h2>Where to find it</h2>
        <p>{field.where_to_find}</p>
        {field.example && (
          <>
            <h2>Example</h2>
            <p>{field.example}</p>
            <p>Example only, use your own information.</p>
          </>
        )}

        <details>
          <summary>Why do they ask this?</summary>
          <p>{field.why_asked}</p>
        </details>
        <details>
          <summary>Who can I ask?</summary>
          <p>{field.who_to_ask}</p>
        </details>

        <nav>
          <button disabled={index === 0} onClick={() => setIndex(index - 1)}>
            Previous
          </button>
          <button
            disabled={index === steps.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            Next
          </button>
        </nav>

        <small>
          <a href={field.source_url}>Official instructions</a>. Form edition{' '}
          {form.edition_date}, reviewed {field.last_reviewed}. This is
          educational information, not legal advice.
        </small>
      </aside>
    </main>
  )
}

export default App
