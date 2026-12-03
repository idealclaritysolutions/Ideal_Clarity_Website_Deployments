import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function ProgramsHero() {
  return (
    <section className="relative py-20 sm:py-28 bg-gradient-to-br from-accent via-accent/95 to-accent/90 text-white overflow-hidden">
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(246,141,62,0.16), transparent 67%)" }}
        aria-hidden="true"
      />
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-5">Work With Me</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black mb-6 text-balance">
            Dream Accelerator™: From Stuck to Launched
          </h1>
          <p className="text-xl sm:text-2xl text-white/90 leading-relaxed mb-4">
            One program. One goal.
          </p>
          <p className="text-lg text-white/75 leading-relaxed max-w-2xl mx-auto mb-10">
            In eight weeks, the thing you&apos;ve been postponing — a business, a book, a podcast, a nonprofit, or the
            idea you can&apos;t shake — exists in the world. Launched. Or I keep coaching you, free, until it does.
          </p>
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
          <p className="mt-5 text-white/60 text-sm">Complimentary 45-minute conversation · No pitch, no pressure</p>
        </div>
      </div>
    </section>
  )
}
