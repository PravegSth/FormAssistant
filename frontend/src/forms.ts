export type FormInfo = {
  code: string
  title: string
  usedFor: string
  filedBy: string
  ready: boolean
}

export const forms: FormInfo[] = [
  {
    code: 'i-765',
    title: 'Application for Employment Authorization',
    usedFor: 'For OPT and the STEM OPT extension',
    filedBy: 'Filed by you, the student',
    ready: true,
  },
  {
    code: 'i-129',
    title: 'Petition for a Nonimmigrant Worker',
    usedFor: 'For H-1B',
    filedBy: 'Filed by your employer',
    ready: false,
  },
]
