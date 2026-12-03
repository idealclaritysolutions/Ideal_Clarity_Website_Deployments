import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function ProgramsHero() {
  return (
    <section className="py-28 sm:py-36 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-6">
            Work With Me
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-navy tracking-tight leading-[1.08] mb-8 text-balance">
            Dream Accelerator™: From Stuck to Launched
          </h1>
          <p className="font-serif text-2xl text-navy leading-relaxed mb-4">One program. One goal.</p>
          <p className="text-lg text-body-muted leading-relaxed max-w-2xl mx-auto mb-10">
            In eight weeks, the thing you&apos;ve been postponing — a business, a book, a podcast, a nonprofit, or the
            idea you can&apos;t shake — exists in the world. Launched. Or I keep coaching you, free, until it does.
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
          <p className="mt-6 text-body-muted text-sm">Complimentary 45-minute conversation · No pitch, no pressure</p>
        </div>
      </div>
    </section>
  )
}
