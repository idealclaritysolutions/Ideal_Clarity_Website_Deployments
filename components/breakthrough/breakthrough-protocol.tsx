import { Card } from "@/components/ui/card"
import { Check, Calendar, Wind, MessageSquare } from "lucide-react"
import { METHOD_STEPS } from "@/lib/cta"

const STEP_DETAIL: Record<number, string[]> = {
  1: [
    "In our first session, we say it out loud — plainly, specifically. Not \"a business someday,\" but the actual thing: the coaching practice, the book, the podcast, the nonprofit.",
    "Until the thing has a name, your brain can keep it vague — and vague is safe. Naming it is the first act of courage, and everything after this gets easier.",
  ],
  2: [
    "Most people think they know what's blocking them: \"I don't know my niche.\" \"I need to build my website first.\" \"I should get certified.\" Those aren't the real blocks. Those are symptoms.",
    "In session, I help you see the pattern you can't see from inside — and separate what's actually true from what fear has dressed up as logic. What you think is blocking you: \"I don't know my niche yet.\" What's actually blocking you: \"If I choose the wrong niche, I'll waste years of my life and look stupid.\" I help you find the real block. Then you name it — out loud.",
  ],
  3: [
    "Once the real block is named, I expose the excuse pattern that's been running the loop — the respectable reasons that keep showing up right on schedule, every time you're about to move.",
    "Then comes the evidence. I give you pieces of evidence that directly contradict your block. Not affirmations. Evidence. For \"If I choose the wrong niche, I'll waste years\": every successful business pivoted at least once; your first niche teaches you what your real niche should be; choosing wrong and adjusting takes months, not years; staying stuck \"figuring it out\" has already cost you a year.",
  ],
  4: [
    "This is where the shift happens. You stop seeing yourself as someone who \"can't\" and start moving like someone who does.",
    "The daily practice does the heavy lifting here: breathwork first, to calm your nervous system so you can look at the belief without triggering fight-or-flight — then the evidence work, read daily while your system is calm, until your brain starts to believe something truer. You're not building confidence. You're becoming the person the thing requires.",
  ],
  5: [
    "No 10-step plans. No overwhelm. I design the first moves with you — the ones that fit your real life, your job, your family, your schedule.",
    "Just the right next step. Then the one after that.",
  ],
  6: [
    "You take action, with support. You get Voxer access between sessions, so you're never stuck alone.",
    "You move scared. You move imperfectly. But you move — and each rep makes the next one easier. That's the flywheel: mindset becomes momentum, and momentum compounds.",
  ],
}

const evidence = [
  "Every successful business pivoted at least once",
  "Your first niche teaches you what your real niche should be",
  "Choosing wrong and adjusting takes months, not years",
  "Staying stuck \"figuring it out\" already cost you a year",
  "You can change your niche in a single afternoon if needed",
]

export function MethodSteps() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-accent text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">The Method, Step By Step</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-4 text-balance">
              Six Steps. One Flywheel.
            </h2>
            <p className="text-lg text-white/75">Momentum that compounds — here&apos;s what each step actually looks like.</p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {METHOD_STEPS.map((step) => (
              <Card key={step.n} className="p-8 sm:p-10 bg-white/[0.06] border border-white/10 rounded-3xl">
                <div className="flex items-start gap-4 sm:gap-5 mb-5">
                  <span className="flex w-12 h-12 items-center justify-center rounded-full bg-primary text-white font-black text-lg shrink-0">
                    {step.n}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white">{step.name}</h3>
                    <p className="text-primary font-semibold text-lg leading-snug">{step.text}</p>
                  </div>
                </div>
                <div className="space-y-4 sm:pl-[68px]">
                  {STEP_DETAIL[step.n].map((para, i) => (
                    <p key={i} className="text-white/75 leading-relaxed">
                      {para}
                    </p>
                  ))}
                  {step.n === 3 && (
                    <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">Evidence looks like this:</p>
                      <ul className="space-y-2">
                        {evidence.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-white/75">
                            <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* The day-to-day rhythm */}
          <Card className="mt-10 p-8 sm:p-10 bg-white text-foreground rounded-3xl border-0 shadow-2xl">
            <div className="text-center mb-8">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-3">The Day-To-Day</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-accent">What Working Together Actually Looks Like</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto sm:mx-0 mb-4">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-accent mb-2">Weekly 1:1 sessions</h4>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  You and I meet for 60 minutes each week. That&apos;s where the current step of the Method gets worked — naming,
                  diagnosing, designing, shipping.
                </p>
              </div>
              <div className="text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto sm:mx-0 mb-4">
                  <Wind className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-accent mb-2">A daily practice, 10–15 minutes</h4>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  Between sessions, the rewiring happens daily: breathwork to calm your nervous system, then
                  evidence-based work that dismantles the belief. Small, daily, non-negotiable.
                </p>
              </div>
              <div className="text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto sm:mx-0 mb-4">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-accent mb-2">Voxer support between sessions</h4>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  When the loop tries to restart mid-week, you don&apos;t wait for the next session. You message me,
                  and we handle it while it&apos;s live.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
