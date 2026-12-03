import { Card } from "@/components/ui/card"

export function AboutApproach() {
  const approaches = [
    {
      number: "1",
      title: "I Identify The Block You Can't See",
      before: 'You think it\'s "I don\'t know my niche."',
      after: 'I show you it\'s "I\'m terrified of choosing wrong and wasting time."',
    },
    {
      number: "2",
      title: "I Help You Remove It Systematically",
      before: "Not with affirmations or positive thinking.",
      after: "With The Ideal Clarity Method™: daily breathwork + evidence-based belief rewiring.",
    },
    {
      number: "3",
      title: "I Make You Execute",
      before: "By week eight: you've launched — your thing exists in the world.",
      after: "I don't let you delay. I don't let you hide.",
    },
  ]

  return (
    <section className="py-24 sm:py-32 bg-mist">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy text-center mb-14 tracking-tight">My Approach</h2>

          <div className="space-y-5">
            {approaches.map((approach, index) => (
              <Card key={index} className="p-8 sm:p-10 bg-white border border-hairline rounded-3xl shadow-[0_1px_3px_rgba(16,40,68,0.05)]">
                <div className="flex flex-col sm:flex-row gap-5 sm:gap-8">
                  <span className="font-serif text-4xl font-bold text-gold-dark leading-none shrink-0">{approach.number}</span>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy mb-3">{approach.title}</h3>
                    <div className="space-y-2">
                      <p className="text-body-muted leading-relaxed">{approach.before}</p>
                      <p className="text-body font-medium leading-relaxed">{approach.after}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
