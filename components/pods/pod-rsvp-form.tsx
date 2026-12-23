'use client'

import { useActionState, useState } from 'react'
import { AlertCircle, CheckCircle2, Video } from 'lucide-react'
import { submitPodRsvp, type PodRsvpState } from '@/app/actions/pod-rsvp'
import { POD_KEYS, POD_SESSIONS, formatSessionDate, type PodKey } from '@/lib/pod-sessions'
import { Button } from '@/components/ui/button'

const initialState: PodRsvpState = { status: 'idle', message: '' }

const inputClass =
  'w-full rounded-lg border border-stone bg-card px-4 py-2.5 font-sans text-[15px] text-charcoal placeholder:text-charcoal/40 focus:border-deep-teal focus:outline-none focus:ring-2 focus:ring-deep-teal/20'

const labelClass = 'font-sans text-sm font-semibold text-charcoal'

export function PodRsvpForm({ datesByPod }: { datesByPod: Record<PodKey, string[]> }) {
  const [state, formAction, pending] = useActionState(submitPodRsvp, initialState)
  const [pod, setPod] = useState<PodKey>('wednesday')
  const [selected, setSelected] = useState<string[]>([])
  const dates = datesByPod[pod]

  if (state.status === 'success' && state.pod && state.dates) {
    const session = POD_SESSIONS[state.pod]
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-xl border border-sage-deep/40 bg-sage-light px-6 py-10 text-center"
      >
        <CheckCircle2 className="size-8 text-sage-deep" aria-hidden="true" />
        <p className="font-serif text-2xl font-semibold text-deep-teal">You&apos;re in</p>
        <p className="max-w-md font-serif text-[15px] leading-relaxed text-charcoal/80">
          {session.label}, {session.time}. {state.message}
        </p>
        <ul className="flex flex-wrap justify-center gap-2">
          {state.dates.map((d) => (
            <li
              key={d}
              className="rounded-full border border-deep-teal/30 bg-card px-3 py-1 font-sans text-sm text-deep-teal"
            >
              {formatSessionDate(d)}
            </li>
          ))}
        </ul>
        <Button asChild size="lg" className="font-sans font-semibold">
          <a href={session.meetUrl} target="_blank" rel="noopener noreferrer">
            <Video className="size-4" aria-hidden="true" />
            Save the Google Meet link
          </a>
        </Button>
        <p className="font-sans text-xs text-charcoal/60">{session.meetUrl}</p>
      </div>
    )
  }

  function choosePod(next: PodKey) {
    setPod(next)
    setSelected([])
  }

  function toggle(date: string) {
    setSelected((prev) => (prev.includes(date) ? prev.filter((d) => d !== date) : [...prev, date]))
  }

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className={`${labelClass} mb-2`}>Which pod works for you?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {POD_KEYS.map((key) => (
            <label
              key={key}
              className="flex cursor-pointer flex-col gap-0.5 rounded-lg border border-stone bg-card px-4 py-3 has-[:checked]:border-deep-teal has-[:checked]:bg-teal-light/40"
            >
              <span className="flex items-center gap-3 font-sans text-[15px] font-semibold text-charcoal">
                <input
                  type="radio"
                  name="pod"
                  value={key}
                  checked={pod === key}
                  onChange={() => choosePod(key)}
                  className="size-4 accent-deep-teal"
                />
                {POD_SESSIONS[key].label}
              </span>
              <span className="pl-7 font-sans text-sm text-charcoal/70">{POD_SESSIONS[key].time}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <legend className={labelClass}>Dates you plan to join</legend>
          <button
            type="button"
            onClick={() => setSelected(dates.slice(0, 6))}
            className="font-sans text-sm font-semibold text-teal-mid underline-offset-4 hover:underline"
          >
            Select the next 6 weeks
          </button>
        </div>
        <p className="font-sans text-sm leading-relaxed text-charcoal/70">
          We suggest 4 to 6 weeks in a row for real support from the group.
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {dates.map((d) => (
            <label
              key={d}
              className="flex cursor-pointer items-center justify-center rounded-lg border border-stone bg-card px-2 py-2.5 font-sans text-sm text-charcoal transition-colors focus-within:ring-2 focus-within:ring-deep-teal/30 has-[:checked]:border-deep-teal has-[:checked]:bg-deep-teal has-[:checked]:text-primary-foreground"
            >
              <input
                type="checkbox"
                name="dates"
                value={d}
                checked={selected.includes(d)}
                onChange={() => toggle(d)}
                className="sr-only"
              />
              {formatSessionDate(d)}
            </label>
          ))}
        </div>
        <p className="font-sans text-xs text-charcoal/60" aria-live="polite">
          {selected.length} {selected.length === 1 ? 'week' : 'weeks'} selected
        </p>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClass}>
            Your name
          </label>
          <input id="name" name="name" required maxLength={120} autoComplete="name" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={inputClass}
          />
        </div>
      </div>

      {state.status === 'error' && (
        <p role="alert" className="flex items-start gap-2 font-sans text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {state.message}
        </p>
      )}

      <Button type="submit" size="lg" disabled={pending} className="font-sans font-semibold">
        {pending ? 'Saving…' : 'RSVP and get the link'}
      </Button>
    </form>
  )
}
