import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL, METHOD_STEPS, METHOD_TAGLINE } from "@/lib/cta"

export function MethodSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-accent text-white relative overflow-hidden">
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(246,141,62,0.14), transparent 67%)" }}
        aria-hidden="true"
      />
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">How It Works</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-4 text-balance">
            The Ideal Clarity Method™
          </h2>
          <p className="text-lg sm:text-xl text-white/75">{METHOD_TAGLINE}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto mb-14">
          {METHOD_STEPS.map((step) => (
            <div
              key={step.n}
              className="p-7 sm:p-8 rounded-2xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.09] transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="flex w-10 h-10 items-center justify-center rounded-full bg-primary text-white font-black text-base shrink-0">
                  {step.n}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">{step.name}</h3>
              </div>
              <p className="text-white/80 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6 h-auto rounded-full bg-primary hover:bg-primary/90 text-white shadow-xl hover:shadow-2xl transition-all font-bold whitespace-normal text-center leading-snug"
          >
            <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {CTA_LABEL}
              <ArrowRight className="h-5 w-5 ml-2 shrink-0" />
            </Link>
          </Button>
          <p className="mt-5 text-white/60">
            Want the day-to-day detail?{" "}
            <Link href="/how-it-works" className="text-primary font-semibold hover:underline underline-offset-4">
              See how the method works, step by step
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
