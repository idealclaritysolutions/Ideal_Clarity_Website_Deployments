"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-planning-loop.jpg"
          alt="Breaking through the planning loop"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent/95 via-accent/90 to-accent/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-20 sm:py-24">
        <div className="max-w-4xl">
          <p className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-7">
            For high-achieving professionals ready for their next chapter
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-7 leading-[1.08] text-balance">
            You Know What To Do. You Just Can&apos;t Seem To Make Yourself Do It.
          </h1>

          <div className="space-y-4 mb-10">
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl">
              You&apos;ve been postponing it for 6+ months — a business, a book, a podcast, a nonprofit, or the idea
              you can&apos;t shake. You&apos;ve done the research. Watched the videos. Made the plans.
            </p>
            <p className="text-lg sm:text-xl md:text-2xl text-white font-semibold leading-relaxed">
              But every time you&apos;re about to start, something pulls you back into planning mode.
            </p>
            <p className="text-xl sm:text-2xl md:text-3xl text-primary font-bold leading-relaxed">
              There&apos;s a block. Let&apos;s remove it — and launch in eight weeks.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6 h-auto rounded-full shadow-lg hover:shadow-xl transition-all w-full sm:w-auto bg-primary hover:bg-primary/90 font-bold whitespace-normal text-center leading-snug"
            >
              <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                {CTA_LABEL}
                <ArrowRight className="h-5 w-5 ml-2 shrink-0" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6 h-auto rounded-full shadow-lg hover:shadow-xl transition-all w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 font-semibold"
            >
              <Link href="#how-it-works">
                See How It Works
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-white/70 text-sm sm:text-base">
            Complimentary 45-minute conversation. No pitch. No pressure. Just clarity.
          </p>
        </div>
      </div>
    </section>
  )
}
