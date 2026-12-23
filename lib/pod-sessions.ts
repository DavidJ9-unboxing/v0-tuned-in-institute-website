export const POD_SESSIONS = {
  wednesday: {
    label: 'Wednesdays',
    time: '3:00–3:45 p.m. MT',
    firstDate: '2027-01-06',
    meetUrl: 'https://meet.google.com/vst-nqtc-rdj',
  },
  thursday: {
    label: 'Thursdays',
    time: '12:00–12:45 p.m. MT',
    firstDate: '2027-01-14',
    meetUrl: 'https://meet.google.com/mkp-mzpg-hbn',
  },
} as const

export type PodKey = keyof typeof POD_SESSIONS

export const POD_KEYS = Object.keys(POD_SESSIONS) as PodKey[]

export const UPCOMING_WEEKS = 8

export const POD_AGENDA = [
  { minutes: 5, title: 'Welcome and grounding' },
  { minutes: 10, title: 'A parenting insight or concept from the Tuned In methodology' },
  { minutes: 25, title: 'Open conversation, questions and shared learning' },
  { minutes: 5, title: 'Practical takeaways for the week' },
] as const

function todayInDenver() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Denver',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

function addDays(isoDate: string, days: number) {
  const d = new Date(`${isoDate}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

export function upcomingDates(pod: PodKey, count = UPCOMING_WEEKS) {
  const today = todayInDenver()
  const dates: string[] = []
  let date: string = POD_SESSIONS[pod].firstDate
  while (date < today) date = addDays(date, 7)
  while (dates.length < count) {
    dates.push(date)
    date = addDays(date, 7)
  }
  return dates
}

export function formatSessionDate(isoDate: string, style: 'short' | 'long' = 'short') {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: style === 'long' ? 'long' : 'short',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
  }).format(new Date(`${isoDate}T12:00:00Z`))
}
