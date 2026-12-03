import { Card } from "@/components/ui/card"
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
    <section className="py-20 sm:py-28 bg-muted/40">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 sm:p-12 bg-white border-2 border-secondary/30 shadow-xl rounded-3xl text-center mb-10">
            <div className="w-14 h-14 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-7 h-7 text-secondary" />
            </div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-secondary mb-4">The Launch Guarantee</p>
            <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-black text-accent leading-snug max-w-3xl mx-auto mb-6 text-balance">
              {GUARANTEE_TEXT}
            </p>
            <p className="text-foreground/70 leading-relaxed max-w-2xl mx-auto">{LAUNCHED_DEFINITION}</p>
          </Card>

          <div className="grid md:grid-cols-2 gap-8">
            {/* What you WILL have */}
            <div className="p-8 rounded-3xl bg-white border-2 border-secondary/20 shadow-sm">
              <h3 className="font-serif text-xl font-bold mb-6 text-accent">What you WILL have:</h3>
              <ul className="space-y-3">
                {willHave.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-secondary/20 shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-secondary" />
                    </div>
                    <p className="text-foreground/80 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* What is NOT guaranteed */}
            <div className="p-8 rounded-3xl bg-white border-2 border-border shadow-sm">
              <h3 className="font-serif text-xl font-bold mb-6 text-accent">What I won&apos;t promise you:</h3>
              <ul className="space-y-3">
                {notGuaranteed.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-destructive/10 shrink-0 mt-0.5">
                      <X className="w-4 h-4 text-destructive" />
                    </div>
                    <p className="text-foreground/70 leading-relaxed">{item}</p>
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
