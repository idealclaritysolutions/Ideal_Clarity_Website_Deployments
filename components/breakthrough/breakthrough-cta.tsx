import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function MethodCTA() {
  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">
          Complimentary 45-Minute Conversation
        </p>
        <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] mb-6 text-balance">
          Ready To See What&apos;s Blocking You?
        </h2>
        <div className="h-px w-12 bg-gold mx-auto mb-6" aria-hidden="true" />
        <p className="text-lg text-body-muted mb-10 max-w-2xl mx-auto leading-relaxed">
          Book your FREE Next Chapter Conversation. In 45 minutes, you&apos;ll know exactly what&apos;s in your way —
          and what to do about it.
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
      </div>
    </section>
  )
}
