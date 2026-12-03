import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, HeartHandshake, Compass } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function FinalCTA() {
  return (
    <section className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">
          Complimentary 45-Minute Conversation
        </p>
        <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] mb-6 max-w-3xl mx-auto">
          Ready To Stop Postponing And Start Building?
        </h2>
        <p className="text-lg text-body-muted leading-relaxed mb-10 max-w-2xl mx-auto">
          Let&apos;s find the move you are ready to make. In one focused, honest conversation, I&apos;ll help you identify what&apos;s actually blocking you — and your clear next step. No pitch. No pressure.
        </p>

        <Button
          asChild
          size="lg"
          className="rounded-full bg-primary hover:bg-orange-dark text-white font-semibold px-9 py-4 h-auto text-base sm:text-lg whitespace-normal text-center leading-snug"
        >
          <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            {CTA_LABEL}
          </Link>
        </Button>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-body-muted text-sm sm:text-base font-medium">
          <span className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-gold-dark" />
            45 minutes
          </span>
          <span className="hidden sm:inline text-gold-dark" aria-hidden="true">·</span>
          <span className="flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-gold-dark" />
            Complimentary
          </span>
          <span className="hidden sm:inline text-gold-dark" aria-hidden="true">·</span>
          <span className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-gold-dark" />
            Leave with one clear next step
          </span>
        </div>
      </div>
    </section>
  )
}
