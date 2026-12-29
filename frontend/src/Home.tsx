import { useEffect, useState } from 'react'
import { wakeBackend } from './api'
import { forms, type FormInfo } from './forms'
import { HeroArt } from './HeroArt'
import './Home.css'

function FormCard({ form }: { form: FormInfo }) {
  const content = (
    <>
      <span className="card-code">{form.code.toUpperCase()}</span>
      <span className="card-title">{form.title}</span>
      <span>{form.usedFor}</span>
      <span className="card-filed">{form.filedBy}</span>
      <span className="card-action">
        {form.ready ? 'Open the guide' : 'Coming soon'}
      </span>
    </>
  )

  if (!form.ready) return <div className="card card-soon">{content}</div>
  return (
    <a className="card" href={`/${form.code}`}>
      {content}
    </a>
  )
}

// "I-765", "i765" and "I 765" all become "i765".
const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '')

function matches(form: FormInfo, search: string) {
  const wanted = simplify(search)
  if (simplify(form.code).includes(wanted)) return true
  // One or two letters would match almost every title.
  return (
    wanted.length > 2 && simplify(form.title + form.usedFor).includes(wanted)
  )
}

export function Home() {
  const [search, setSearch] = useState('')
  const found = forms.filter((form) => matches(form, search))
  // While searching, show every match in one list.
  const searching = simplify(search) !== ''
  const main = found.filter((form) => searching || form.group === 'main')
  const extra = found.filter((form) => !searching && form.group === 'extra')

  // The free backend sleeps when nobody uses it. Wake it up early.
  useEffect(wakeBackend, [])

  return (
    <div className="home">
      <header className="home-header">
        <a className="brand" href="/">
          FormAssistant
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-inner">
            <div>
              <h1>Know what goes in every box.</h1>
              <p>
                FormAssistant walks you through U.S. immigration forms one field
                at a time, with plain explanations and examples.
              </p>
              <a className="hero-button" href="#forms">
                Choose a form
              </a>
            </div>
            <HeroArt />
          </div>
        </section>

        <section className="home-section" id="forms">
          <div className="forms-top">
            <h2>Choose your form</h2>
            <input
              type="search"
              className="form-search"
              placeholder="Search forms, like I-765"
              aria-label="Search forms"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <p className="no-forms" role="status">
            {found.length === 0 && 'No forms match your search.'}
          </p>

          {main.length > 0 && (
            <div className="cards">
              {main.map((form) => (
                <FormCard key={form.code} form={form} />
              ))}
            </div>
          )}

          {extra.length > 0 && (
            <>
              <h2 className="extras-title">Helpful extras</h2>
              <p>Small forms you may need when you file by mail.</p>
              <div className="cards">
                {extra.map((form) => (
                  <FormCard key={form.code} form={form} />
                ))}
              </div>
            </>
          )}
        </section>

        <section className="home-section">
          <h2>How it works</h2>
          <ol className="how">
            <li>
              <strong>Pick your form</strong>
              You'll see the real form, page by page.
            </li>
            <li>
              <strong>Click any field</strong>
              Or press Next to go through every field in order.
            </li>
            <li>
              <strong>Read what it's asking</strong>
              See what it means, where to find the answer and an example.
            </li>
          </ol>
          <p className="home-privacy">
            FormAssistant never asks for your personal information. When you're
            ready, fill in the official form from{' '}
            <a href="https://www.uscis.gov">USCIS</a>.
          </p>
        </section>
      </main>

      <footer>
        Educational information only, not legal advice. Not affiliated with
        USCIS or any government agency. For advice about your own case, ask your
        DSO or an immigration attorney.
      </footer>
    </div>
  )
}
