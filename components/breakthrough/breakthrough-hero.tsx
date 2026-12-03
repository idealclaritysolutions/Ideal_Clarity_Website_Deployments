import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL, METHOD_TAGLINE } from "@/lib/cta"

export function MethodHero() {
  return (
    <section className="py-28 sm:py-36 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">How It Works</p>
          <h1 className="font-serif font-bold text-navy tracking-tight text-5xl sm:text-6xl leading-[1.08] mb-6 text-balance">
            The Ideal Clarity Method™
          </h1>
          <p className="font-serif text-2xl text-navy leading-relaxed mb-4">{METHOD_TAGLINE}</p>
          <div className="h-px w-12 bg-gold mx-auto my-6" aria-hidden="true" />
          <p className="text-lg text-body-muted leading-relaxed max-w-2xl mx-auto mb-10">
            This is the process I built to break through my own blocks — and the one I now walk every client through,
            step by step, week by week.
          </p>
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
        </div>
      </div>
    </section>
  )
}
