import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AccessCta } from '@/components/site/access-cta'
import { SectionLabel } from '@/components/site/section-label'
import { SearchBar } from '@/components/site/search-bar'
import { ProgramCard } from '@/components/site/program-card'
import { AskRemiButton } from '@/components/library/remi-launcher'
import { FeaturedGrid } from '@/components/site/featured-grid'
import { Hero } from '@/components/home/hero'
import { BookCover3D } from '@/components/home/book-cover-3d'
import { ScrollToTopOnLoad } from '@/components/home/scroll-to-top-on-load'
import { PodsPerk } from '@/components/home/pods-perk'
import { programs, clinicalFoundations, whatWeAre, whatWeAreNot } from '@/lib/site'
import { getFeaturedLessons } from '@/lib/content'
import { getCurrentUser } from '@/lib/session'

const pillars = [
  {
    title: 'Research-grounded.',
    body: 'Every module is rooted in neuroscience, polyvagal theory, attachment science, and over a decade of clinical practice, translated into real-life practice.',
  },
  {
    title: 'For every stage of life.',
    body: 'From toddlers to adults, age-specific education that meets sensitive humans exactly where they are.',
  },
  {
    title: 'Education plus ongoing support.',
    body: 'Courses, video content, downloadable resources, and a growing library.',
  },
  {
    title: 'Built by clinicians in the room.',
    body: 'Every piece of content was tested in living rooms during meltdowns, at bedtime, and in the quiet moments that mattered most.',
  },
]

const membershipFeatures = [
  'All 4 program tracks',
  'Video, audio and transcripts',
  'Full resource library',
  'Remi, your AI concierge',
  'Connection & Learning Pods',
]

const stats = [
  { number: 'All of us', label: 'carry sensitivities in a fast, overstimulating world' },
  { number: '12+', label: 'years of clinical practice behind every module' },
  { number: '4', label: 'program tracks: children, teens, adults, parenting' },
]

export default async function HomePage() {
  const [featured, user] = await Promise.all([getFeaturedLessons(4), getCurrentUser()])
  return (
    <>
      <ScrollToTopOnLoad />
      <Hero />

      {/* Ask Remi, the AI concierge */}
      <section className="bg-sage-light">
        <div className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8">
          <SearchBar />
          <p className="mt-4 font-sans text-sm text-deep-teal/80">
            Meet Remi, our AI concierge. She draws on everything across the Tuned In Institute and
            Rooted Rhythm to point you to the right resources.
          </p>
          <p className="mx-auto mt-3 max-w-2xl font-serif text-[15px] leading-relaxed text-charcoal/75">
            Derived from a French name meaning &ldquo;oarsman&rdquo; or &ldquo;guide,&rdquo; Remi
            embodies our belief that no one should have to navigate growth, healing, or life&apos;s
            challenges alone. Whether you&apos;re a parent, teen, adult, or sensitive soul seeking
            deeper understanding, Remi is here to help guide the way.
          </p>
          <p className="mx-auto mt-3 max-w-xl font-sans text-xs leading-relaxed text-charcoal/55">
            Remi is an educational guide, not a therapist — she doesn&apos;t diagnose or provide
            treatment. For clinical care, she&apos;ll help you connect with a Rooted Rhythm therapist.
          </p>
        </div>
      </section>

      {/* Why we exist */}
      <section className="bg-sage-light">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-16">
          <SectionLabel>Why we exist</SectionLabel>
          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
            Sensitivity is not a flaw. It&apos;s a different operating system.
          </h2>
          <p className="mt-6 font-serif text-lg leading-relaxed text-charcoal/85">
            The world can be overwhelming. We all have sensitivities, stressors, and moments when we
            feel disconnected from ourselves or the people we love. The problem is not your
            sensitivity. It is how little we are taught to understand and work with it.
          </p>
          <Link
            href="/what-is-sensitivity"
            className="mt-6 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-deep-teal underline decoration-sage decoration-2 underline-offset-4 hover:text-teal-mid"
          >
            Learn about sensitivity <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* Four program tracks */}
      <section className="border-y border-stone bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
          <SectionLabel>The programs</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
            Four program tracks. One research foundation.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {programs.map((program) => (
              <ProgramCard
                key={program.slug}
                name={program.name}
                modules={program.modules}
                status={program.status}
                description={program.description}
                href={`/programs/${program.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Four pillars */}
      <section className="border-y border-stone bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div key={p.title}>
                <span className="block h-1 w-10 bg-sage" />
                <h3 className="mt-5 font-serif text-xl font-semibold text-deep-teal">{p.title}</h3>
                <p className="mt-3 font-serif text-[15px] leading-relaxed text-charcoal/80">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we are / are not */}
      <section className="bg-off-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel center>Where we stand</SectionLabel>
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
              Real research and practice, in a world full of quick fixes.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl font-serif text-lg leading-relaxed text-charcoal/85 text-pretty">
              Mental health is in crisis, and the response has been a flood of pop-up solutions,
              influencer advice, and one-size-fits-all hacks. We are practicing, credentialed
              therapists. Everything we publish is grounded in clinical experience and the research
              behind it, not trends.
            </p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <SectionLabel>What we are</SectionLabel>
            <ul className="mt-6 space-y-3.5">
              {whatWeAre.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 font-serif text-[15px] leading-relaxed text-charcoal/85"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionLabel>What we are not</SectionLabel>
            <ul className="mt-6 space-y-3.5">
              {whatWeAreNot.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 font-serif text-[15px] leading-relaxed text-charcoal/85"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      </section>

      {/* Featured library content */}
      {featured.length > 0 && (
        <section id="featured" className="scroll-mt-24 bg-off-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
            <SectionLabel>From the library</SectionLabel>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
                A few articles that you may find interesting.
              </h2>
              <Button asChild size="lg" className="shrink-0 font-sans font-semibold">
                <Link href="/library">Browse the library</Link>
              </Button>
            </div>
            <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-charcoal/85">
              Browse the library for access to all our resources.
            </p>
            <div className="mt-12">
              <FeaturedGrid items={featured} isMember={Boolean(user)} />
            </div>
          </div>
        </section>
      )}

      {/* The book series */}
      <section className="border-y border-stone bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
          <div className="text-center">
            <SectionLabel center>The book series</SectionLabel>
            <h2 className="mx-auto mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
              Tuned In, from the page to your nervous system.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-serif text-lg leading-relaxed text-charcoal/85">
              Three companion guides and two hands-on workbooks by Sophie Schauermann, LCSW — the
              research-backed foundation behind every program at the Institute.
            </p>
          </div>

          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
            {/* Book One — Parenting */}
            <div className="flex flex-col items-center text-center">
              <div className="w-full max-w-[240px]">
                <BookCover3D
                  src="/images/tuned-in-book-cover.png"
                  alt="Tuned In: A Guide for Parents of Sensitive Children by Sophie Schauermann, LCSW"
                />
              </div>
              <p className="mt-10 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
                Book One
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-deep-teal text-balance">
                A Guide for Parents of Sensitive Children
              </h3>
              <p className="mt-4 max-w-md font-serif text-[15px] leading-relaxed text-charcoal/85">
                The book that started everything — how to understand, support, and raise a sensitive
                child. Available now in paperback and on Kindle, or read the complete book free with
                your library access. Pair it with the{' '}
                <a href="#workbook" className="font-semibold text-deep-teal underline underline-offset-2">
                  parent workbook
                </a>
                .
              </p>
              <div className="mt-7 flex flex-col items-center gap-3">
                <Button asChild size="lg" className="font-sans font-semibold">
                  <Link
                    href={user ? '/library/tuned-in-parenting-2-12-intro?lesson=237' : '/sign-in'}
                  >
                    {user ? 'Read in the library' : 'Sign in to read'}
                  </Link>
                </Button>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
                  >
                    <a
                      href="https://www.amazon.com/dp/B0FFZ8N7N6"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy Paperback
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
                  >
                    <a
                      href="https://www.amazon.com/dp/B0FFNGD6VH"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy on Kindle
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Book Two — Adults */}
            <div className="flex flex-col items-center text-center">
              <div className="w-full max-w-[240px]">
                <BookCover3D
                  src="/images/tuned-in-adults-book-cover.png"
                  alt="Tuned In: A Guide to Reconnecting with Yourself by Sophie Schauermann, LCSW"
                />
              </div>
              <p className="mt-10 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
                Book Two
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-deep-teal text-balance">
                A Guide to Reconnecting with Yourself
              </h3>
              <p className="mt-4 max-w-md font-serif text-[15px] leading-relaxed text-charcoal/85">
                Regulation tools to help you understand your nervous system and find your way back to
                steady. Now available in paperback and on Kindle, or read the complete book free with
                your library access. Pair it with the new{' '}
                <a href="#adult-workbook" className="font-semibold text-deep-teal underline underline-offset-2">
                  companion workbook
                </a>
                .
              </p>
              <div className="mt-7 flex flex-col items-center gap-3">
                <Button asChild size="lg" className="font-sans font-semibold">
                  <Link
                    href={
                      user
                        ? '/library/tuned-in-regulation-tools-for-adults?lesson=220'
                        : '/sign-in'
                    }
                  >
                    {user ? 'Read in the library' : 'Sign in to read'}
                  </Link>
                </Button>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
                  >
                    <a
                      href="https://www.amazon.com/dp/B0H8Q4M1P4"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy Paperback
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
                  >
                    <a
                      href="https://www.amazon.com/dp/B0H8Q7G27L"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy on Kindle
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Book Three — Parenting Teens */}
            <div className="flex flex-col items-center text-center">
              <div className="w-full max-w-[240px]">
                <BookCover3D
                  src="/images/tuned-in-teens-book-cover-v2.png"
                  alt="Tuned In: A Guide for Parents of Sensitive Teens by Sophie Schauermann, LCSW"
                />
              </div>
              <p className="mt-10 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
                Book Three
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-deep-teal text-balance">
                A Guide for Parents of Sensitive Teens
              </h3>
              <p className="mt-4 max-w-md font-serif text-[15px] leading-relaxed text-charcoal/85">
                Support for the adolescent years (12–18) — navigating bigger emotions, growing
                independence, and staying connected to your sensitive teen. Read the complete book
                free with your library access.
              </p>
              <div className="mt-7 flex flex-col items-center gap-3">
                <Button asChild size="lg" className="font-sans font-semibold">
                  <Link
                    href={
                      user
                        ? '/library/tuned-in-parenting-for-teens-12-18-course?lesson=319'
                        : '/sign-in'
                    }
                  >
                    {user ? 'Read in the library' : 'Sign in to read'}
                  </Link>
                </Button>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
                  >
                    <a
                      href="https://www.amazon.com/dp/B0HBW4P19H"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy Paperback
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
                  >
                    <a
                      href="https://www.amazon.com/dp/B0H6XFSM4R"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy on Kindle
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Companion workbooks */}
          <div id="workbook" className="mt-16 grid scroll-mt-24 gap-8 lg:grid-cols-2">
  <div className="flex min-w-0 flex-col items-center gap-8 rounded-lg border border-stone bg-off-white p-8 text-center sm:flex-row sm:items-start sm:text-left">
  <div className="w-full max-w-[160px] shrink-0">
  <BookCover3D
  src="/images/tuned-in-workbook-cover.jpg"
  alt="Tuned In: A practical guide for parents of sensitive children, Workbook Companion Series, by Sophie Schauermann, LCSW"
  />
  </div>
  <div className="flex min-w-0 flex-1 flex-col items-center sm:items-start">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
                  New · Companion Workbook · Parents
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-deep-teal text-balance">
                  The Tuned In Workbook
                </h3>
                <p className="mt-2 font-serif text-base italic text-charcoal/85">
                  A practical guide for parents of sensitive children
                </p>
                <p className="mt-4 font-serif text-[15px] leading-relaxed text-charcoal/85">
                  Put the ideas from Book One into practice. Guided reflections, exercises, and
                  at-home tools to help you understand your sensitive child and respond with more
                  calm and confidence — one page at a time. Download the free PDF with your library
                  access, or order a printed copy.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                  <Button asChild size="lg" className="font-sans font-semibold">
                    {user ? (
                      <a
                        href="https://drive.google.com/file/d/1xkc8NJyLDFRgheGxHuW4HKStWbtNiPJj/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get the free PDF
                      </a>
                    ) : (
                      <Link href="/sign-in">Sign in for the free PDF</Link>
                    )}
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
                  >
                    <a
                      href="https://www.amazon.com/dp/B0HNJFJ17D"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy on Amazon
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div
              id="adult-workbook"
  className="flex min-w-0 scroll-mt-24 flex-col items-center gap-8 rounded-lg border border-stone bg-off-white p-8 text-center sm:flex-row sm:items-start sm:text-left"
  >
  <div className="w-full max-w-[160px] shrink-0">
  <BookCover3D
  src="/images/tuned-in-adults-workbook-cover.jpg"
  alt="Tuned In: Regulation Tools for Adults, An 8-Week Journey to Greater Calm and Connection, by Sophie Schauermann, LCSW"
  />
  </div>
  <div className="flex min-w-0 flex-1 flex-col items-center sm:items-start">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
                  New · Companion Workbook · Adults
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-deep-teal text-balance">
                  Regulation Tools for Adults
                </h3>
                <p className="mt-2 font-serif text-base italic text-charcoal/85">
                  An 8-week journey to greater calm and connection
                </p>
                <p className="mt-4 font-serif text-[15px] leading-relaxed text-charcoal/85">
                  Regulation 101, alongside Book Two. Learn your nervous system&apos;s states, build
                  a personal toolkit, set loving boundaries, and practice rupture and repair — with a
                  seven-day practice, reflections, and journaling pages in every chapter. Download
                  the free PDF with your library access, or order a printed copy.
                </p>
                <p className="mt-3 rounded-md bg-sage-light/40 px-4 py-3 font-sans text-sm leading-relaxed text-charcoal">
                  <span className="font-semibold">Writing in it:</span>{' '}the PDF isn&apos;t typeable.
                  On an iPad, open it in Files, Books, or GoodNotes and fill in the blanks with an
                  Apple Pencil, or print the pages and write by hand.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                  <Button asChild size="lg" className="font-sans font-semibold">
                    {user ? (
                      <a href="/api/workbooks/adults" target="_blank" rel="noopener noreferrer">
                        Get the free PDF
                      </a>
                    ) : (
                      <Link href="/sign-in">Sign in for the free PDF</Link>
                    )}
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-deep-teal font-sans font-semibold text-deep-teal hover:bg-deep-teal hover:text-off-white"
                  >
                    <a
                      href="https://www.amazon.com/dp/B0HSSNCTLM"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy on Amazon
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Membership unlock band */}
      <section className="bg-deep-teal text-off-white">
        <div className="mx-auto max-w-5xl px-5 py-14 text-center sm:px-8 md:py-16">
          <p className="section-label section-label-center !text-sage-light">One membership</p>
          <h2 className="mx-auto mt-6 max-w-2xl font-serif text-3xl font-semibold leading-tight text-balance sm:text-4xl">
            Rooted Rhythm and Madrega clients unlock the full Tuned In library.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-relaxed text-off-white/85">
            All courses, all resources, all new content, past and future, in one place. Created by
            the licensed therapists at Rooted Rhythm and available to Rooted Rhythm and Madrega
            clients, who are granted access by their care team.
          </p>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {membershipFeatures.map((f) => (
              <li key={f} className="font-sans text-sm text-off-white/90">
                {f}
              </li>
            ))}
          </ul>
          <AccessCta className="mt-10 bg-off-white font-sans font-semibold text-deep-teal hover:bg-off-white/90" />
        </div>
      </section>

      <PodsPerk isMember={Boolean(user)} />

      {/* AI Concierge preview */}
      <section className="bg-off-white">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 md:py-16">
          <SectionLabel center>Meet Remi</SectionLabel>
          <h2 className="mt-5 text-center font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
            24/7 AI Concierge. Personal answers, anytime.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center font-serif text-lg leading-relaxed text-charcoal/85">
            Parenting a sensitive child at 11pm and hit a wall? Remi is there, trained on every
            module, every resource, and every principle in our curriculum.
          </p>
          <div className="mt-10 flex justify-center">
            <AskRemiButton label="Ask Remi" />
          </div>
          <p className="mt-8 text-center font-sans text-sm text-charcoal/60">
            Available 24/7 · Trained on Tuned In curriculum · Personalized to your child&apos;s age
          </p>
        </div>
      </section>

      {/* Founder story */}
      <section className="border-y border-stone bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-16">
          <SectionLabel>Our story</SectionLabel>
          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
            Born from a decade of families who felt unseen.
          </h2>
          <p className="mt-6 font-serif text-lg leading-relaxed text-charcoal/85">
            After twelve years sitting with parents who felt confused, overwhelmed, and sometimes
            defeated by their child&apos;s intensity, our founder saw a pattern: the children
            weren&apos;t broken. The understanding around them was.
          </p>
          <p className="mt-4 font-serif text-lg leading-relaxed text-charcoal/85">
            The Institute is where that clinical experience becomes a curriculum, so the next
            parent does not have to start from scratch at the hardest moment of the day.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-deep-teal underline decoration-sage decoration-2 underline-offset-4 hover:text-teal-mid"
          >
            Read our story <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-off-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 sm:px-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-5xl font-semibold text-deep-teal">{s.number}</p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-charcoal/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clinical approach */}
      <section className="bg-deep-teal text-off-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
          <p className="section-label !text-sage-light">Our clinical approach</p>
          <h2 className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-balance sm:text-4xl">
            The science of sensitivity, made practical.
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {clinicalFoundations.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-off-white/15 bg-teal-deep/40 p-6"
              >
                <span className="block h-1 w-8 bg-sage" />
                <h3 className="mt-4 font-serif text-lg font-semibold leading-snug">{f.title}</h3>
                <p className="mt-3 font-serif text-sm leading-relaxed text-off-white/80">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooted Rhythm partnership */}
      <section className="bg-off-white">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <SectionLabel>In-person care</SectionLabel>
          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-deep-teal text-balance sm:text-4xl">
            In-person therapy across four states.
          </h2>
          <p className="mt-6 font-serif text-lg leading-relaxed text-charcoal/85">
            The Tuned In Institute partners with Rooted Rhythm Therapy, a network of clinicians
            specializing in sensitive children, teens, and adults. Our educational content and their
            clinical care are designed to work together. When you need real support from a licensed
            professional, you can set up a consultation with a Rooted Rhythm therapist.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="font-sans font-semibold">
              <a
                href="https://www.rootedrhythm.com/contactus"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a consultation
              </a>
            </Button>
            <a
              href="https://www.rootedrhythm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-deep-teal underline decoration-sage decoration-2 underline-offset-4 hover:text-teal-mid"
            >
              Visit Rooted Rhythm Therapy <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
