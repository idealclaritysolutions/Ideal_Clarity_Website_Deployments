export function PatternSection() {
  const loopSteps = [
    { text: '"I need to figure out my niche first."', timing: "You say:" },
    { text: '"Actually, maybe I should get certified."', timing: "Three weeks later:" },
    { text: '"I should build my website before I reach out to anyone."', timing: "Two months later:" },
  ]

  return (
    <section className="py-24 sm:py-28 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">
            Does This Sound Familiar?
          </p>
          <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1]">
            The Planning Loop
          </h2>
          <div className="h-px w-12 bg-gold mx-auto mt-6" aria-hidden="true" />
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8 max-w-5xl mx-auto mb-16">
          {loopSteps.map((step) => (
            <div key={step.timing} className="text-center md:text-left">
              <p className="text-xs uppercase tracking-wider text-orange-dark font-bold mb-3">{step.timing}</p>
              <p className="font-serif text-xl text-navy italic leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-hairline pt-12 max-w-2xl mx-auto text-center">
          <p className="text-lg text-body-muted leading-relaxed mb-5">The reasons keep changing. The pattern doesn&apos;t.</p>
          <p className="font-serif text-2xl text-navy font-bold leading-snug mb-5">
            You don&apos;t have an information problem. You have a block.
          </p>
          <p className="text-lg text-body-muted leading-relaxed mb-5">
            And underneath the block is an interpretation: you&apos;ve been reading the uncertainty of a new chapter as
            evidence about your capability. Those are two very different things.
          </p>
          <p className="text-lg text-body-muted leading-relaxed">
            You can&apos;t think your way past a block. You identify it, remove it, and take action. That&apos;s what I do.
          </p>
        </div>
      </div>
    </section>
  )
}
