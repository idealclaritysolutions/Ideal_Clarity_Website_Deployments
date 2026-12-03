import { Check, X } from "lucide-react"

export function AboutCredentials() {
  const experience = [
    "15+ years in corporate (nearly a decade at Fortune 1 company)",
    "Built multiple businesses from scratch",
    "Built Ideal Clarity alongside a corporate career — not by leaving my job",
  ]

  const dontHave = [
    "Coaching certifications (my credibility is my lived experience)",
    "A perfect Instagram feed (I teach execution, not aesthetics)",
    "A fancy marketing funnel (my clients come from conversations)",
  ]

  const doHave = [
    "A proprietary methodology that works (The Ideal Clarity Method™)",
    "Proof I practise what I teach (I built this the same way I coach my clients to build)",
    "The ability to see your blocks when you can't",
  ]

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy text-center mb-14 tracking-tight">Credentials</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Experience */}
            <div className="p-7 sm:p-8 rounded-3xl bg-cream border border-hairline">
              <h3 className="font-serif text-lg font-bold text-navy mb-5">Experience</h3>
              <ul className="space-y-3">
                {experience.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-body leading-relaxed">
                    <Check className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What I DON'T Have */}
            <div className="p-7 sm:p-8 rounded-3xl bg-mist border border-hairline">
              <h3 className="font-serif text-lg font-bold text-navy mb-5">What I DON&apos;T Have</h3>
              <ul className="space-y-3">
                {dontHave.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-body-muted leading-relaxed">
                    <X className="w-4 h-4 text-body-muted/60 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What I DO Have */}
            <div className="p-7 sm:p-8 rounded-3xl bg-cream-tint border border-hairline">
              <h3 className="font-serif text-lg font-bold text-navy mb-5">What I DO Have</h3>
              <ul className="space-y-3">
                {doHave.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-body leading-relaxed">
                    <Check className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
