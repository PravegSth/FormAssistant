import { useEffect, useState } from 'react'
import { getForm, type FormGuide } from './api'
import { Guide } from './Guide'

export function GuidePage({ code }: { code: string }) {
  const [form, setForm] = useState<FormGuide | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    document.title = `Form ${code.toUpperCase()} guide | FormAssistant`
    getForm(code)
      .then(setForm)
      .catch(() => setFailed(true))
  }, [code])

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
