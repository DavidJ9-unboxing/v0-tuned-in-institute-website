import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { TeamAccessForm } from '@/components/auth/team-access-form'

export const metadata: Metadata = {
  title: 'Rooted Rhythm Team',
  description:
    'Rooted Rhythm team members can set up their Tuned In Institute account or reset their password.',
}

const steps = [
  'Enter your @rootedrhythm.com email below.',
  'Open the link we email you and choose a password.',
  'Sign in. You have admin access to create client logins and reset passwords.',
]

export default function TeamPage() {
  return (
    <section className="bg-off-white">
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-5 py-20 sm:px-8">
        <div className="flex size-16 items-center justify-center overflow-hidden rounded-full bg-deep-teal">
          <Image
            src="/logos/tii-logo-mark.png"
            alt=""
            width={120}
            height={120}
            className="size-16 scale-[2.1] object-contain"
          />
        </div>
        <h1 className="mt-6 text-balance text-center font-serif text-3xl font-semibold text-deep-teal">
          Rooted Rhythm Team
        </h1>
        <p className="mt-2 text-pretty text-center font-serif text-[15px] leading-relaxed text-charcoal/70">
          Set up your account or reset your password. Same form for both.
        </p>

        <ol className="mt-6 flex w-full flex-col gap-3 rounded-xl border border-stone bg-card px-5 py-4">
          {steps.map((step, i) => (
            <li key={step} className="flex items-start gap-3 font-sans text-sm leading-relaxed text-charcoal/85">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-deep-teal font-sans text-xs font-semibold text-off-white"
              >
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <TeamAccessForm />

        <p className="mt-6 text-center font-sans text-sm text-charcoal/60">
          Already set up?{' '}
          <Link href="/sign-in" className="font-semibold text-deep-teal underline">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  )
}
