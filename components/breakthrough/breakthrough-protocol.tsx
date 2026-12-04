import { Card } from "@/components/ui/card"
import { Check, Calendar, Wind, MessageSquare } from "lucide-react"
import { METHOD_STEPS } from "@/lib/cta"
import { MethodJourney } from "@/components/breakthrough/method-journey"

const STEP_DETAIL: Record<number, string[]> = {
  1: [
    "In our first session, we say it out loud — plainly, specifically. Not \"a business someday,\" but the actual thing: the coaching practice, the book, the podcast, the nonprofit.",
    "Until the thing has a name, your brain can keep it vague — and vague is safe. Naming it is the first act of courage, and everything after this gets easier.",
  ],
  2: [
    "Most people think they know what's blocking them: \"I don't know my niche.\" \"I need to build my website first.\" \"I should get certified.\" Those aren't the real blocks. Those are symptoms.",
    "In session, I help you see the pattern you can't see from inside, and separate what's actually true from what fear has dressed up as logic. What you think is blocking you: \"I don't know my niche yet.\" What's actually blocking you: \"If I choose the wrong niche, I'll waste years of my life and look stupid.\" Once we find the real block, you name it — out loud.",
  ],
  3: [
    "This is where we identify the interpretation: you've been reading the uncertainty of a new chapter as evidence about your capability. We separate what is actually true from what the interpretation claims — then we put it to the test.",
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
    "You take action, with support. You can text or call me between sessions, so you're never stuck alone.",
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
    <section id="how-it-works" className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">The Method, Step By Step</p>
            <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] mb-4 text-balance">
              Six Steps. One Flywheel.
            </h2>
            <p className="text-lg text-body-muted leading-relaxed">Momentum that compounds — here&apos;s what each step actually looks like.</p>
          </div>

          <MethodJourney>
            {METHOD_STEPS.map((step) => (
              <Card key={step.n} className="p-8 sm:p-10 bg-white border border-hairline shadow-[0_1px_3px_rgba(16,40,68,0.05)] rounded-3xl">
                <div className="flex items-start gap-4 sm:gap-5 mb-5">
                  <span className="step-numeral font-serif text-4xl text-gold-dark leading-none shrink-0">{step.n}</span>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-navy">{step.name}</h3>
                    <p className="font-semibold text-orange-dark text-lg leading-snug">{step.text}</p>
                  </div>
                </div>
                <div className="space-y-4 sm:pl-[52px]">
                  {STEP_DETAIL[step.n].map((para, i) => (
                    <p key={i} className="text-base sm:text-lg text-body-muted leading-[1.75]">
                      {para}
                    </p>
                  ))}
                  {step.n === 3 && (
                    <div className="p-5 bg-cream-tint rounded-2xl border border-hairline">
                      <p className="text-sm font-bold text-orange-dark uppercase tracking-wide mb-3">Evidence looks like this:</p>
                      <ul className="space-y-2">
                        {evidence.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-body">
                            <Check className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </MethodJourney>

          {/* The day-to-day rhythm */}
          <Card className="mt-10 p-8 sm:p-10 bg-white border border-hairline shadow-[0_1px_3px_rgba(16,40,68,0.05)] rounded-3xl">
            <div className="text-center mb-8">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-3">The Day-To-Day</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy">What Working Together Actually Looks Like</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center sm:text-left">
                <Calendar className="w-6 h-6 text-gold-dark mx-auto sm:mx-0 mb-4" />
                <h4 className="font-bold text-navy mb-2">Weekly 1:1 sessions</h4>
                <p className="text-body-muted leading-relaxed text-sm">
                  You and I meet for 60 minutes each week. That&apos;s where the current step of the Method gets worked — naming,
                  diagnosing, designing, shipping.
                </p>
              </div>
              <div className="text-center sm:text-left">
                <Wind className="w-6 h-6 text-gold-dark mx-auto sm:mx-0 mb-4" />
                <h4 className="font-bold text-navy mb-2">A daily practice, 10–15 minutes</h4>
                <p className="text-body-muted leading-relaxed text-sm">
                  Between sessions, the rewiring happens daily: breathwork to calm your nervous system, then
                  evidence-based work that dismantles the belief. Small, daily, non-negotiable.
                </p>
              </div>
              <div className="text-center sm:text-left">
                <MessageSquare className="w-6 h-6 text-gold-dark mx-auto sm:mx-0 mb-4" />
                <h4 className="font-bold text-navy mb-2">Text and call support between sessions</h4>
                <p className="text-body-muted leading-relaxed text-sm">
                  When the loop tries to restart mid-week, you don&apos;t wait for the next session. Text or call me, and we handle it while it&apos;s live.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
