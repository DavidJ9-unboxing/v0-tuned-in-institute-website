import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/site/page-hero'
import { SectionLabel } from '@/components/site/section-label'
import { AgeStageCard } from '@/components/guides/age-stage-card'
import {
  ageStages,
  firstSteps,
  getHelpSigns,
  mediaSteps,
  mistakes,
  socialMediaPoints,
} from '@/lib/guides/hard-news'

export const metadata: Metadata = {
  title: 'How to Talk to Your Kids About Traumatic Events in the News',
  description:
    'A free, age-by-age guide for parents on talking with children about frightening public events and the upsetting videos they see on social media.',
}

export default function HardNewsGuidePage() {
  return (
    <>
      <PageHero
        label="Free guide for families"
        title="How to talk to your kids about traumatic events in the news."
        intro="When something frightening happens in the world, children often see it before we have a chance to explain it, usually through a video on someone's phone. You don't need perfect words. Your child mostly needs a calm adult who is willing to stay in the conversation."
      >
        <nav aria-label="Jump to an age group" className="flex flex-wrap gap-2">
          {ageStages.map((stage) => (
            <a
              key={stage.id}
              href={`#${stage.id}`}
              className="rounded-full border border-deep-teal/30 bg-card px-4 py-2 font-sans text-sm font-semibold text-deep-teal transition-colors hover:bg-deep-teal hover:text-off-white"
            >
              {stage.ages}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="bg-off-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionLabel>Before you start</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
            Six steps that work at any age.
          </h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {firstSteps.map((step, i) => (
              <li key={step.title} className="flex flex-col rounded-xl border border-stone bg-card p-7">
                <span className="font-sans text-xs font-semibold uppercase tracking-widest text-sage-deep">
                  Step {i + 1}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-deep-teal">{step.title}</h3>
                <p className="mt-2 font-serif text-[15px] leading-relaxed text-charcoal/80">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-stone bg-paper">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
          <SectionLabel>Age by age</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
            What to say, and what to watch for.
          </h2>
          <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-charcoal/85">
            Ages are a guide, not a rule. Sensitive children and kids who have lived through
            something hard may need the gentler approach of a younger stage.
          </p>
          <div className="mt-12 flex flex-col gap-8">
            {ageStages.map((stage) => (
              <AgeStageCard key={stage.id} stage={stage} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep-teal text-off-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="section-label !text-sage-light">Social media</p>
          <h2 className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-balance sm:text-4xl">
            {"A video isn't just a video to a child's nervous system."}
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {socialMediaPoints.map((point) => (
              <div key={point.title} className="rounded-xl border border-off-white/15 bg-teal-deep/40 p-6">
                <span className="block h-1 w-8 bg-sage" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-lg font-semibold">{point.title}</h3>
                <p className="mt-3 font-serif text-[15px] leading-relaxed text-off-white/80">
                  {point.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-xl bg-off-white p-7 text-charcoal sm:p-8">
            <h3 className="font-serif text-xl font-semibold text-deep-teal">
              Simple ways to protect your family online
            </h3>
            <ul className="mt-4 grid list-disc gap-x-10 gap-y-2 pl-5 font-serif text-[15px] leading-relaxed text-charcoal/85 marker:text-sage md:grid-cols-2">
              {mediaSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-off-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionLabel>Common missteps</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
            {"What doesn't help, even with the best intentions."}
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {mistakes.map((m) => (
              <div key={m.title} className="rounded-xl border border-stone bg-card p-7">
                <h3 className="font-serif text-xl font-semibold text-deep-teal">{m.title}</h3>
                <p className="mt-2 font-serif text-[15px] leading-relaxed text-charcoal/80">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-stone bg-sage-light">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-2">
          <div>
            <SectionLabel>When to reach out</SectionLabel>
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance">
              Most kids recover with time and support. Some need more.
            </h2>
            <p className="mt-5 font-serif text-lg leading-relaxed text-charcoal/85">
              Consider talking with a child therapist if you notice:
            </p>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 font-serif text-[15px] leading-relaxed text-charcoal/85 marker:text-sage-deep">
              {getHelpSigns.map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-5 rounded-xl border border-deep-teal/20 bg-card p-7 sm:p-8">
            <h3 className="font-serif text-xl font-semibold text-deep-teal">If you need help right now</h3>
            <p className="font-serif text-[15px] leading-relaxed text-charcoal/85">
              Call or text <strong className="font-sans text-deep-teal">988</strong>, the Suicide
              &amp; Crisis Lifeline, any time, day or night. For immediate danger, call{' '}
              <strong className="font-sans text-deep-teal">911</strong>.
            </p>
            <p className="font-serif text-[15px] leading-relaxed text-charcoal/85">
              For ongoing support, our therapists work with sensitive kids, teens and their parents.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="bg-deep-teal font-sans font-semibold text-off-white hover:bg-teal-deep">
                <Link href="/request-access">Get support</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
              >
                <Link href="/resources">More resources</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
