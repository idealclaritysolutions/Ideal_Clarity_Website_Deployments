import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function AboutCTA() {
  return (
    <section className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
          Complimentary 45-Minute Conversation
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy mb-6 text-balance tracking-tight">
          Ready to remove what&apos;s blocking you?
        </h2>
        <p className="text-lg sm:text-xl text-body-muted mb-11 max-w-2xl mx-auto leading-relaxed">
          Book your FREE Next Chapter Conversation and let&apos;s identify what&apos;s really keeping you stuck — in
          45 minutes, you&apos;ll know what&apos;s in your way and your first step forward.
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
