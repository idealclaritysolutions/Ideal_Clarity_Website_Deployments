const WEEKS = [
  {
    week: "Week 1",
    title: "Name the Thing",
    step: "Define",
    description:
      "You say it out loud, in plain words — the actual thing. In this first session, we also agree on your finish line: the one the guarantee is measured against.",
    outcome: "The thing has a name — and so does \"launched.\"",
  },
  {
    week: "Week 2",
    title: "Find the Real Constraint",
    step: "Diagnose",
    description:
      "We separate facts from fear: what's genuinely in the way, and what's fear dressed up as logic. Most of what you thought was a constraint isn't.",
    outcome: "You see which concerns deserve a response — and which were protecting you from being seen.",
  },
  {
    week: "Week 3",
    title: "Uncover the Belief",
    step: "Decode",
    description:
      "I expose the excuse pattern running the loop and the belief underneath it — the one that feels like a fact. Underneath it sits an interpretation: you've been reading the uncertainty of a new chapter as evidence about your capability. Then you build the evidence case against it.",
    outcome: "The belief gets named, and the daily evidence work begins.",
  },
  {
    week: "Week 4",
    title: "Become the Person",
    step: "Rebuild",
    description:
      "The identity shift. Daily breathwork and evidence work have been rewiring the belief; now we lock in who you're becoming — not who you've been.",
    outcome: "You stop asking \"can I do this?\" and start asking \"what's the next move?\"",
  },
  {
    week: "Week 5",
    title: "Map the Plan",
    step: "Design",
    description:
      "We map the first moves that fit your real life — your job, your family, your schedule. No 10-step master plan. The right next step, then the one after that.",
    outcome: "A clear plan you can actually execute in the life you actually have.",
  },
  {
    week: "Week 6",
    title: "Ship the First Piece",
    step: "Do",
    description:
      "The first piece goes out: the offer made, the page live, the episode recorded, the chapter sent. Imperfect. Scared. Done.",
    outcome: "The thing exists outside your head — and the flywheel starts turning.",
  },
  {
    week: "Week 7",
    title: "Get Your Reps In",
    step: "Do",
    description:
      "Repetition builds evidence your brain can't argue with. More offers, more pages, more episodes — with text and call support from me between sessions as the old loop tries to restart.",
    outcome: "Momentum compounds. Moving starts to feel normal.",
  },
  {
    week: "Week 8",
    title: "Ship It",
    step: "Do",
    description:
      "Launch week. We cross the finish line we named in Week 1. And if we haven't crossed it, my guarantee kicks in: I keep coaching you, free, until you do.",
    outcome: "Launched — or I keep coaching you until it is.",
  },
]

export function ProgramWeeks() {
  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
              The 8-Week Arc
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy tracking-tight leading-[1.1] mb-5 text-balance">
              What Happens, Week By Week
            </h2>
            <p className="text-lg text-body-muted max-w-2xl mx-auto leading-relaxed">
              Dream Accelerator™ runs on The Ideal Clarity Method™ — six steps across eight weeks, from naming the
              thing to shipping it.
            </p>
          </div>

          <div className="divide-y divide-hairline border-t border-b border-hairline">
            {WEEKS.map((week) => (
              <article key={week.week} className="py-8 grid sm:grid-cols-[120px_1fr] gap-4 sm:gap-8">
                <div>
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark">
                    {week.week}
                  </p>
                  <p className="font-serif text-lg font-bold text-gold-dark mt-2">{week.step}</p>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-navy tracking-tight mb-3">{week.title}</h3>
                  <p className="text-body-muted leading-relaxed mb-4">{week.description}</p>
                  <p className="text-body leading-relaxed">
                    <span className="text-gold-dark font-bold mr-2" aria-hidden="true">
                      →
                    </span>
                    {week.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
