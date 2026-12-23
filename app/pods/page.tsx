import type { Metadata } from 'next'
import { connection } from 'next/server'
import { PageHero } from '@/components/site/page-hero'
import { PodRsvpForm } from '@/components/pods/pod-rsvp-form'
import { POD_AGENDA, POD_KEYS, upcomingDates, type PodKey } from '@/lib/pod-sessions'

export const metadata: Metadata = {
  title: 'Parenting Pods RSVP',
  description:
    'Drop-in Parenting Pods from The Tuned In Institute. Pick Wednesdays or Thursdays, choose your dates, and get the Google Meet link.',
}

export default async function PodsPage() {
  await connection()
  const datesByPod = Object.fromEntries(POD_KEYS.map((k) => [k, upcomingDates(k)])) as Record<
    PodKey,
    string[]
  >

  return (
    <main>
      <PageHero
        label="Parenting Pods"
        title="A weekly drop-in space for parents"
        intro="45 minutes on Google Meet with other parents and a Tuned In facilitator. Pick a day, choose the weeks you plan to come, and we'll email you the link."
      />

      <div className="mx-auto flex max-w-4xl flex-col gap-12 px-5 py-12 sm:px-8 md:flex-row md:gap-14">
        <section aria-labelledby="rsvp-heading" className="flex flex-col gap-5 md:flex-[3]">
          <h2 id="rsvp-heading" className="font-serif text-2xl font-semibold text-deep-teal">
            RSVP
          </h2>
          <PodRsvpForm datesByPod={datesByPod} />
        </section>

        <aside className="flex flex-col gap-8 md:flex-[2]">
          <section aria-labelledby="flow-heading" className="flex flex-col gap-4">
            <h2 id="flow-heading" className="font-serif text-xl font-semibold text-deep-teal">
              How the 45 minutes flow
            </h2>
            <ol className="flex flex-col">
              {POD_AGENDA.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-4 border-b border-stone py-3 last:border-b-0"
                >
                  <span className="w-14 shrink-0 font-sans text-sm font-semibold text-sage-deep">
                    {item.minutes} min
                  </span>
                  <span className="font-serif text-[15px] leading-relaxed text-charcoal">
                    {item.title}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="rhythm-heading"
            className="flex flex-col gap-3 rounded-xl bg-sage-light p-5"
          >
            <h2 id="rhythm-heading" className="font-serif text-lg font-semibold text-deep-teal">
              Find your rhythm
            </h2>
            <p className="font-serif text-[15px] leading-relaxed text-charcoal/85">
              We suggest coming 4 to 6 weeks in a row to get real support from the group. If you
              need to miss a week, no big deal. Try to block out the time, make the space, and join
              whenever you&apos;re ready.
            </p>
          </section>
        </aside>
      </div>
    </main>
  )
}
