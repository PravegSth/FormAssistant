export type FormInfo = {
  code: string
  title: string
  usedFor: string
  filedBy: string
  group: 'main' | 'extra'
  ready: boolean
}

export const forms: FormInfo[] = [
  {
    code: 'i-765',
    title: 'Application for Employment Authorization',
    usedFor: 'For OPT and the STEM OPT extension',
    filedBy: 'Filed by you, the student',
    group: 'main',
    ready: true,
  },
  {
    code: 'i-983',
    title: 'Training Plan for STEM OPT Students',
    usedFor: 'For the STEM OPT extension',
    filedBy: 'Completed by you and your employer, for your DSO',
    group: 'main',
    ready: true,
  },
  {
    code: 'i-129',
    title: 'Petition for a Nonimmigrant Worker',
    usedFor: 'For H-1B',
    filedBy: 'Filed by your employer',
    group: 'main',
    ready: true,
  },
  {
    code: 'i-140',
    title: 'Immigrant Petition for Alien Workers',
    usedFor: 'For an employment-based green card',
    filedBy: 'Filed by your employer, or by you in some categories',
    group: 'main',
    ready: true,
  },
  {
    code: 'i-539',
    title: 'Application to Extend/Change Nonimmigrant Status',
    usedFor: 'To extend your stay or change your status',
    filedBy: 'Filed by you, such as an H-4 spouse, visitor or student',
    group: 'main',
    ready: true,
  },
  {
    code: 'i-539a',
    title: 'Supplemental Information for Form I-539',
    usedFor: 'For each family member included on Form I-539',
    filedBy: 'Attached to Form I-539, one for each person',
    group: 'main',
    ready: true,
  },
  {
    code: 'i-131',
    title: 'Application for Travel Documents, Parole Documents, and Arrival/Departure Records',
    usedFor: 'For advance parole and other travel documents',
    filedBy: 'Filed by you, such as while Form I-485 is pending',
    group: 'main',
    ready: true,
  },
  {
    code: 'g-1145',
    title: 'e-Notification of Application/Petition Acceptance',
    usedFor: 'Get a text or email when USCIS accepts your form',
    filedBy: 'Optional, for forms sent by mail',
    group: 'extra',
    ready: true,
  },
  {
    code: 'g-1450',
    title: 'Authorization for Credit Card Transactions',
    usedFor: 'Pay the filing fee with a card',
    filedBy: 'For forms sent by mail',
    group: 'extra',
    ready: true,
  },
  {
    code: 'g-1650',
    title: 'Authorization for ACH Transactions',
    usedFor: 'Pay the filing fee from a U.S. bank account',
    filedBy: 'For forms sent by mail',
    group: 'extra',
    ready: true,
  },
]
