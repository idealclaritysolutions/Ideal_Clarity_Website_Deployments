import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function BlogClosingCTA() {
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-br from-accent via-accent/95 to-accent/90 text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-6 text-balance">
          Ready to stop planning and start moving?
        </h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Book your FREE Next Chapter Conversation. In 45 minutes, you&apos;ll know exactly what&apos;s blocking you —
          and your first step forward.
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
