import { useEffect, useState } from 'react'
import { getForm, type FormGuide } from './api'
import { Guide } from './Guide'
import './App.css'

function App() {
  const [form, setForm] = useState<FormGuide | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    getForm('i-765')
      .then(setForm)
      .catch(() => setFailed(true))
  }, [])

  if (failed) {
    return (
      <p className="message" role="alert">
        Sorry, the guide couldn't be loaded. Please try again.
      </p>
    )
  }
  if (!form) {
    return (
      <p className="message">
        Loading the guide... The first visit can take about a minute.
      </p>
    )
  }

  return <Guide form={form} />
}

export default App
