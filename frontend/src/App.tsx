import { forms } from './forms'
import { GuidePage } from './GuidePage'
import { Home } from './Home'
import './App.css'

function App() {
  // "/" is the home page and "/i-765" is the guide for that form.
  const path = window.location.pathname.replace(/^\/|\/$/g, '')
  if (path === '') return <Home />

  const form = forms.find((item) => item.code === path && item.ready)
  if (form) return <GuidePage code={form.code} />

  return (
    <p className="message">
      We couldn't find that page. <a href="/">Go to the home page</a>
    </p>
  )
}

export default App
