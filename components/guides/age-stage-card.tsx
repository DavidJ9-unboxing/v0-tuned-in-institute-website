import type { AgeStage } from '@/lib/guides/hard-news'

export function AgeStageCard({ stage }: { stage: AgeStage }) {
  return (
    <article
      id={stage.id}
      aria-labelledby={`${stage.id}-title`}
      className="scroll-mt-24 overflow-hidden rounded-xl border border-stone bg-card"
    >
      <header className="flex flex-col gap-1 border-b border-stone bg-sage-light px-6 py-5 sm:px-8">
        <p className="font-sans text-xs font-semibold uppercase tracking-widest text-sage-deep">
          {stage.ages}
        </p>
        <h3
          id={`${stage.id}-title`}
          className="font-serif text-2xl font-semibold text-deep-teal"
        >
          {stage.title}
        </h3>
      </header>

      <div className="grid gap-8 px-6 py-7 sm:px-8 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div>
            <h4 className="font-sans text-sm font-semibold text-deep-teal">
              What they understand
            </h4>
            <p className="mt-2 font-serif text-[15px] leading-relaxed text-charcoal/85">
              {stage.understands}
            </p>
          </div>
          <div>
            <h4 className="font-sans text-sm font-semibold text-deep-teal">What helps</h4>
            <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 font-serif text-[15px] leading-relaxed text-charcoal/85 marker:text-sage">
              {stage.helps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h4 className="font-sans text-sm font-semibold text-deep-teal">You might say</h4>
            <div className="mt-2 flex flex-col gap-3">
              {stage.say.map((line) => (
                <blockquote
                  key={line}
                  className="rounded-lg border-l-2 border-sage bg-paper px-4 py-3 font-serif text-[15px] italic leading-relaxed text-deep-teal"
                >
                  {`\u201c${line}\u201d`}
                </blockquote>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-sans text-sm font-semibold text-deep-teal">Watch for</h4>
            <p className="mt-2 font-serif text-[15px] leading-relaxed text-charcoal/85">
              {stage.watchFor}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
