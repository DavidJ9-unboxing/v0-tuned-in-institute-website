import { ArrowUpRight, MapPin, Play, Users } from 'lucide-react'
import { SectionLabel } from '@/components/site/section-label'

const VIDEO_ID = 'JnenX5o8tzU'

export function TestingResources() {
  return (
    <section className="border-t border-stone bg-off-white" aria-labelledby="testing-resources-heading">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionLabel>Psychological &amp; educational testing</SectionLabel>
        <h2
          id="testing-resources-heading"
          className="mt-5 font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl"
        >
          Wondering if your child should be tested?
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-charcoal/80 text-pretty">
          Start with our expert conversation, then talk with specialists who can guide you through
          the process.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <article className="flex flex-col overflow-hidden rounded-xl border border-stone bg-card lg:col-span-3">
            <div className="aspect-video w-full bg-deep-teal">
              <iframe
                className="size-full"
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
                title="Should You Test Your Child? Benefits & Drawbacks of Psychological and Educational Testing"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-7">
              <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-sage">
                <Play className="size-4" aria-hidden="true" />
                Video
              </div>
              <h3 className="font-serif text-xl font-semibold text-deep-teal text-balance">
                Should You Test Your Child? Benefits &amp; Drawbacks of Psychological and
                Educational Testing
              </h3>
              <p className="font-serif text-[15px] leading-relaxed text-charcoal/80">
                Dawn Torpey, Ed.S. and Dr. Michael Donovan of Psychological &amp; Educational
                Testing Specialists join Sophie Schauermann, LCSW and Erin Wheatley, LCSW to talk
                about when testing helps, what it can and can&apos;t tell you, and how to prepare
                your child.
              </p>
              <a
                href={`https://youtu.be/${VIDEO_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1 pt-2 font-sans text-sm font-semibold text-deep-teal hover:underline"
              >
                Watch on YouTube
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </article>

          <article className="flex flex-col gap-4 rounded-xl border border-stone bg-sage-light p-7 lg:col-span-2">
            <div className="flex size-11 items-center justify-center rounded-lg bg-off-white text-deep-teal">
              <Users className="size-5" aria-hidden="true" />
            </div>
            <div className="font-sans text-xs font-semibold uppercase tracking-wider text-deep-teal/70">
              Referral
            </div>
            <h3 className="font-serif text-xl font-semibold text-deep-teal text-balance">
              Psychological &amp; Educational Testing Specialists
            </h3>
            <p className="font-serif text-[15px] leading-relaxed text-charcoal/80">
              Parent consultations to help you understand psychological and educational testing,
              available to families in any state.
            </p>
            <p className="font-serif text-[15px] leading-relaxed text-charcoal/80">
              Full psychological and educational evaluations for children in New Jersey.
            </p>
            <a
              href="https://testingspecialistsnj.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-deep-teal px-5 py-2.5 font-sans text-sm font-semibold text-off-white transition-colors hover:bg-deep-teal/90"
            >
              Visit testingspecialistsnj.com
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </article>
        </div>

        <aside className="mt-6 flex flex-col gap-4 rounded-xl border border-stone bg-card p-7 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-sage-light text-deep-teal">
            <MapPin className="size-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-serif text-lg font-semibold text-deep-teal text-balance">
              Looking for testing closer to home?
            </h3>
            <p className="font-serif text-[15px] leading-relaxed text-charcoal/80 text-pretty">
              We also keep referrals for local testing in each city and state we serve. Talk with
              your therapist and they&apos;ll connect you with trusted providers near you.
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
