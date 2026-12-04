import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(242,140,40,0.10), transparent 67%)" }}
        aria-hidden="true"
      />
      {/* Living hero: slow ambient aurora drift in the brand palette (CSS only) */}
      <div
        className="aurora-blob aurora-a w-[540px] h-[540px] -top-40 -left-32"
        style={{ background: "radial-gradient(circle, rgba(217,178,95,0.28), transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-b w-[620px] h-[620px] -bottom-56 -right-32"
        style={{ background: "radial-gradient(circle, rgba(242,140,40,0.16), transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-c w-[460px] h-[460px] top-1/3 left-1/2"
        style={{ background: "radial-gradient(circle, rgba(205,164,78,0.14), transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative py-28 sm:py-36">
        <div className="grid lg:grid-cols-[11fr_9fr] gap-14 lg:gap-16 items-center">
          <div className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-6">
              FOR HIGH-ACHIEVING PROFESSIONALS READY FOR THEIR NEXT CHAPTER
            </p>
            <h1 className="font-serif font-bold text-navy text-5xl sm:text-6xl lg:text-[4.4rem] leading-[1.06] tracking-tight mb-7">
              You Know What To Do. You Just Can&apos;t Seem To Make Yourself Do It.
            </h1>
            <p className="text-xl text-body-muted leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
              You&apos;ve been postponing it for months — a business, a book, a podcast, a nonprofit, or the idea you
              can&apos;t shake.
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
            <p className="mt-5 text-sm text-body-muted">
              Complimentary 45-minute conversation · No pitch, no pressure
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-gold"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/portrait.jpg"
                alt="Chi-Chi Jones, Mindset & Momentum Coach"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
