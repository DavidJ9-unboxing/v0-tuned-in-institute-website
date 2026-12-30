'use client'

import { useActionState } from 'react'
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import { requestTeamAccess, type TeamAccessState } from '@/app/team/actions'
import { Button } from '@/components/ui/button'

const inputClass =
  'w-full rounded-lg border border-stone bg-card px-4 py-2.5 font-sans text-[15px] text-charcoal placeholder:text-charcoal/40 focus:border-deep-teal focus:outline-none focus:ring-2 focus:ring-deep-teal/20'

const labelClass = 'font-sans text-sm font-semibold text-charcoal'

const initialState: TeamAccessState = { status: 'idle' }

export function TeamAccessForm() {
  const [state, formAction, pending] = useActionState(requestTeamAccess, initialState)

  if (state.status === 'sent') {
    return (
      <div
        role="status"
        className="mt-8 flex w-full flex-col items-center gap-4 rounded-2xl border border-sage-deep/40 bg-sage-light px-8 py-10 text-center"
      >
        <CheckCircle2 className="size-10 text-sage-deep" aria-hidden="true" />
        <h2 className="font-serif text-2xl font-semibold text-deep-teal">Check your inbox</h2>
        <p className="max-w-sm font-serif text-[15px] leading-relaxed text-charcoal/80">
          We sent a link to <strong className="font-semibold">{state.email}</strong>. Open it to
          choose your password, then sign in. The link expires in one hour.
        </p>
        <p className="max-w-sm font-sans text-sm leading-relaxed text-charcoal/60">
          Nothing after a few minutes? Check spam, or submit the form again.
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="mt-8 flex w-full flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="team-name" className={labelClass}>
          Your name <span className="font-normal text-charcoal/50">(new accounts only)</span>
        </label>
        <input
          id="team-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          className={inputClass}
          placeholder="First and last name"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="team-email" className={labelClass}>
          Rooted Rhythm email
        </label>
        <input
          id="team-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClass}
          placeholder="you@rootedrhythm.com"
        />
      </div>

      {state.status === 'error' && (
        <p role="alert" className="flex items-start gap-2 font-sans text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {state.message}
        </p>
      )}

      <Button type="submit" size="lg" disabled={pending} className="mt-2 font-sans font-semibold">
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          'Email me a link'
        )}
      </Button>
    </form>
  )
}
