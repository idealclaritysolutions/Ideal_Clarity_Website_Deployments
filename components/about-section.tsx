import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-gold"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/images/portrait.jpg" alt="Chidinma 'Chi-Chi' Jones" fill className="object-cover" />
            </div>
          </div>

          <div>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">Who You&apos;ll Meet</p>
            <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] mb-6">Why Work With Me?</h2>
            <h3 className="font-serif text-2xl font-bold text-navy mb-1">Chi-Chi Jones</h3>
            <p className="text-lg text-orange-dark font-medium">Mindset &amp; Momentum Coach</p>
            <p className="text-body-muted mb-6">Founder, Ideal Clarity Solutions LLC</p>

            <p className="text-lg text-body-muted leading-relaxed mb-5">
              My background is fifteen-plus years of corporate leadership, including nearly a decade at a
              Fortune 500 company. And for over a decade, I postponed the thing I knew I was called to —
              coaching. I wanted the perfect plan, the right certification, the right moment. I kept saying,
              &quot;Maybe next year.&quot;
            </p>
            <p className="text-lg text-body-muted leading-relaxed mb-8">
              I broke through it — not by leaving my job or throwing my life into chaos, but by doing the same work I now do with my clients.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary hover:bg-orange-dark text-white font-semibold px-9 py-4 h-auto text-base sm:text-lg whitespace-normal text-center leading-snug"
              >
                <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  {CTA_LABEL}
                </Link>
              </Button>
              <Link href="/about" className="inline-flex items-center gap-2 text-orange-dark font-semibold hover:underline underline-offset-4">
                More about me
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
