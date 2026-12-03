import { Card } from "@/components/ui/card"
import { Sparkles, BookOpen } from "lucide-react"

export function MethodScenarios() {
  const scenarios = [
    {
      icon: Sparkles,
      label: "Scenario 1",
      title: "The Perfectionist",
      situation:
        "You've been planning to launch your coaching business for 2 years. You've got the certification, the website, the business plan. But you haven't made a single offer.",
      walkthrough: [
        { step: "Define", text: "You name the thing, plainly: the coaching practice, live and taking clients." },
        { step: "Diagnose", text: "I help you find the real block — it's not perfectionism. It's fear of being seen as \"not ready.\"" },
        { step: "Decode", text: "You see the pattern: every \"one more thing\" that appears right before a launch step." },
        { step: "Rebuild", text: "Daily breathwork and evidence work rewire the identity — from \"someone getting ready\" to someone who offers." },
        { step: "Design", text: "Your first move isn't a launch. It's one conversation." },
        { step: "Do", text: "You take imperfect action — and make your first offer within two weeks." },
      ],
    },
    {
      icon: BookOpen,
      label: "Scenario 2",
      title: "The Overwhelmed Achiever",
      situation:
        "You're a senior leader with a book inside you. You've started it 4 times. Each time, life got busy and you stopped.",
      walkthrough: [
        { step: "Define", text: "You name the thing: the book, finished — a complete first draft." },
        { step: "Diagnose", text: "I help you find the block — you've been telling yourself you need \"a clear month\" to write. That month is never coming." },
        { step: "Decode", text: "You see the pattern: writing only counts when it's a big, perfect block of time." },
        { step: "Rebuild", text: "The identity shifts — from \"someone who writes someday\" to \"someone who writes.\"" },
        { step: "Design", text: "Your moves fit your real life: 30 minutes a day, not 4-hour blocks." },
        { step: "Do", text: "Rep after rep, you finish your first draft in eight weeks." },
      ],
    },
  ]

  return (
    <section className="py-20 sm:py-28 bg-muted/40">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">The Method In Action</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-accent text-balance">
              What This Looks Like In Real Life
            </h2>
          </div>

          <div className="space-y-8">
            {scenarios.map((scenario, index) => (
              <Card key={index} className="p-8 sm:p-10 bg-white border border-border shadow-lg rounded-3xl">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <scenario.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-primary uppercase tracking-wide">{scenario.label}</span>
                    <h3 className="font-serif text-2xl font-bold text-accent">{scenario.title}</h3>
                  </div>
                </div>

                <p className="text-lg text-foreground/80 leading-relaxed mb-8">{scenario.situation}</p>

                <div className="space-y-4">
                  {scenario.walkthrough.map((row, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                      <span className="font-bold text-accent sm:w-24 shrink-0">
                        {i + 1}. {row.step}
                      </span>
                      <p className="text-foreground/75 leading-relaxed">{row.text}</p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <Card className="mt-10 p-8 bg-accent text-white text-center rounded-3xl border-0">
            <p className="font-serif text-xl sm:text-2xl font-bold mb-2">Every outcome starts the same way: by moving.</p>
            <p className="text-white/80 leading-relaxed">
              Because the alternative — staying in planning mode — gets you zero data and zero momentum.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
