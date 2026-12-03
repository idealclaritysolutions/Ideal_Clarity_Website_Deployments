import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function AboutCTA() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-accent via-accent/95 to-accent/90 text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">
          Complimentary 45-Minute Conversation
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-6 text-balance">
          Ready to remove what&apos;s blocking you?
        </h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Book your FREE Next Chapter Conversation and let&apos;s identify what&apos;s really keeping you stuck — in
          45 minutes, you&apos;ll know what&apos;s in your way and your first step forward.
        </p>
        <Button
          asChild
          size="lg"
          className="text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6 h-auto rounded-full bg-primary hover:bg-primary/90 text-white shadow-xl hover:shadow-2xl transition-all font-bold whitespace-normal text-center leading-snug"
        >
          <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            {CTA_LABEL}
          </Link>
        </Button>
      </div>
    </section>
  )
}
