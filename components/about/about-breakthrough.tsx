import { Card } from "@/components/ui/card"
import { Lightbulb, Target, Zap } from "lucide-react"

export function AboutBreakthrough() {
  const steps = [
    {
      icon: Target,
      week: "Week 1",
      title: "Identified the real block",
      description: '(not "I need more time" but "I\'m terrified of being seen and judged")',
    },
    {
      icon: Zap,
      week: "Days 2-10",
      title: "Systematically dismantled it",
      description: "using breathwork and evidence-based belief rewiring",
    },
    {
      icon: Lightbulb,
      week: "Then",
      title: "Executed",
      description: "Built my offer. Reached out to my network. Made offers.",
    },
  ]

  return (
    <section className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy mb-12 text-center tracking-tight">The Breakthrough</h2>

          <Card className="p-8 sm:p-12 bg-white border border-hairline rounded-3xl shadow-[0_1px_3px_rgba(16,40,68,0.05)] mb-14">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-navy mb-6 text-center text-balance">
              One day I realized: I&apos;m not confused. I&apos;m blocked.
            </p>
            <p className="text-lg text-body-muted leading-relaxed text-center max-w-2xl mx-auto">
              And the block wasn&apos;t going away by consuming more content or making more plans.
              I had to identify what was actually stopping me and dismantle it.
            </p>
          </Card>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy mb-10 text-center">So I created The Ideal Clarity Method™.</h3>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {steps.map((step, index) => (
              <Card key={index} className="p-7 bg-white border border-hairline rounded-3xl shadow-none text-center">
                <step.icon className="w-7 h-7 text-gold-dark mx-auto mb-5" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-dark mb-2 block">{step.week}</span>
                <h4 className="font-serif text-lg font-bold text-navy mb-2">{step.title}</h4>
                <p className="text-body-muted text-sm leading-relaxed">{step.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center space-y-4">
            <p className="font-serif text-2xl font-bold text-navy">And it worked.</p>
            <p className="text-lg text-body-muted max-w-2xl mx-auto leading-relaxed">
              Not because I &quot;got over my fear.&quot; Because I removed the block that was creating the fear.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
