import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL, METHOD_STEPS, METHOD_TAGLINE } from "@/lib/cta"

export function MethodSection() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">How It Works</p>
          <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] mb-5">
            The Ideal Clarity Method™
          </h2>
          <p className="text-lg text-body-muted leading-relaxed">{METHOD_TAGLINE}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 max-w-6xl mx-auto mb-16">
          {METHOD_STEPS.map((step) => (
            <div key={step.n}>
              <p className="text-4xl font-serif text-gold-dark mb-3">{step.n}</p>
              <h3 className="font-serif text-xl font-bold text-navy mb-2">{step.name}</h3>
              <p className="text-body-muted leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary hover:bg-orange-dark text-white font-semibold px-9 py-4 h-auto text-base sm:text-lg whitespace-normal text-center leading-snug"
          >
            <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {CTA_LABEL}
              <ArrowRight className="h-5 w-5 ml-2 shrink-0" />
            </Link>
          </Button>
          <p className="mt-5 text-body-muted">
            Want the day-to-day detail?{" "}
            <Link href="/how-it-works" className="text-orange-dark font-semibold hover:underline underline-offset-4">
              See how the method works, step by step
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
