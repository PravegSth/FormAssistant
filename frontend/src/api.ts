export type Field = {
  key: string
  item_number: string
  label: string
  meaning: string
  options: { label: string; text: string }[]
  note: string
  why_asked: string
  where_to_find: string
  example: string
  who_to_ask: string
  source_url: string
  last_reviewed: string
  page: number
  box_x: number
  box_y: number
  box_width: number
  box_height: number
}

export type FormGuide = {
  code: string
  title: string
  edition_date: string
  sections: { key: string; title: string; fields: Field[] }[]
}

const API_URL = import.meta.env.VITE_API_URL ?? ''

export function wakeBackend() {
  fetch(`${API_URL}/api/health/`).catch(() => {})
}

export async function getForm(code: string): Promise<FormGuide> {
  const response = await fetch(`${API_URL}/api/forms/${code}/`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}
