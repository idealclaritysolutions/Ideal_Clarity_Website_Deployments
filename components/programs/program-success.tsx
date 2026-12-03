import { ShieldCheck, Check, X } from "lucide-react"
import { GUARANTEE_TEXT, LAUNCHED_DEFINITION } from "@/lib/cta"

export function ProgramGuarantee() {
  const willHave = [
    "The real block identified — and dismantled, not just discussed",
    "A daily practice that keeps the old loop from restarting",
    "Real reps in the world: offers made, pieces shipped, feedback received",
    "Momentum — and the skill to identify and remove future blocks yourself",
  ]

  const notGuaranteed = [
    "A specific income or number of clients (that depends on your offer, your market, and how you show up)",
    "Feeling \"100% confident\" first (confidence comes from action, not before it)",
    "Results without the work (the guarantee requires you to show up and do every step)",
  ]

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 sm:p-12 bg-cream-tint border border-hairline rounded-3xl shadow-[0_1px_3px_rgba(16,40,68,0.05)] text-center mb-12">
            <div className="w-14 h-14 rounded-full bg-white border border-hairline flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-7 h-7 text-gold-dark" />
            </div>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
              The Launch Guarantee
            </p>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-navy leading-snug max-w-3xl mx-auto mb-6 text-balance">
              {GUARANTEE_TEXT}
            </p>
            <p className="text-body-muted leading-relaxed max-w-2xl mx-auto">{LAUNCHED_DEFINITION}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
            <div>
              <h3 className="font-serif text-xl font-bold mb-6 text-navy">What you WILL have:</h3>
              <ul className="space-y-4">
                {willHave.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <p className="text-body leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl border border-hairline bg-white shadow-[0_1px_3px_rgba(16,40,68,0.05)]">
              <h3 className="font-serif text-xl font-bold mb-6 text-navy">What I won&apos;t promise you:</h3>
              <ul className="space-y-4">
                {notGuaranteed.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-body-muted/60 shrink-0 mt-0.5" />
                    <p className="text-body-muted leading-relaxed">{item}</p>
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
