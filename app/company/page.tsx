import type { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DivisionPanels } from "@/components/company/division-panels"

export const metadata: Metadata = {
  title: "Our Company | Ideal Clarity Solutions LLC",
  description:
    "Ideal Clarity Solutions LLC is the parent company of Ideal Clarity, coaching for high achievers ready to launch, and OpsUnlock, operations automation for local businesses.",
}

export default function CompanyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero — one centered column: the parent story as text and graphic */}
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
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative py-12 sm:py-16">
            <div className="text-center max-w-2xl mx-auto">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
                  Ideal Clarity Solutions LLC
                </p>
                <p className="sr-only">
                  Ideal Clarity Solutions LLC is the home of two divisions: Ideal Clarity, a coaching practice,
                  and OpsUnlock, operations automation for local businesses.
                </p>
                {/* Fused lockup: the giant gradient "2" leads the headline's
                    second line, so the numeral and the words are one beat.
                    The numeral is decorative (aria-hidden); an sr-only "Two"
                    keeps the heading's accessible name exact. Gradient and
                    shimmer are CSS only (see globals.css). */}
                <h1 className="font-serif font-bold text-navy tracking-tight text-5xl sm:text-6xl leading-[1.06]">
                  <span className="block">One company.</span>
                  <span className="block mt-1 sm:mt-2">
                    <span
                      aria-hidden="true"
                      className="division-in division-numeral inline-block font-serif font-bold leading-[0.8] text-[5.5rem] sm:text-[7rem] mr-2 sm:mr-3"
                    >
                      2
                    </span>
                    <span className="sr-only">Two</span> ways we help.
                  </span>
                </h1>
                <p className="mt-4 text-sm font-medium tracking-wide text-body-muted">
                  divisions, one standard of care
                </p>
                <div className="h-px w-12 bg-gold mx-auto mt-9 mb-5" aria-hidden="true" />
                <h2 className="font-serif font-bold text-primary tracking-tight text-4xl sm:text-[2.75rem] leading-[1.12]">
                  How may we serve you today?
                </h2>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 pt-10 sm:pt-12 pb-20 sm:pb-24">
            <DivisionPanels />
          </div>
        </section>

        {/* Founder close */}
        <section className="bg-cream">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-24">
            <div className="grid lg:grid-cols-[9fr_11fr] gap-14 lg:gap-16 items-center max-w-6xl mx-auto">
              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                <div
                  className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-gold"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                  <Image
                    src="/images/chichi-headshot.jpg"
                    alt="Chi Chi Jones in her office, with the Ideal Clarity Solutions sign behind her"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
                  The Founder
                </p>
                <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] mb-6">
                  Led by Chi Chi Jones.
                </h2>
                <p className="text-xl text-body-muted leading-relaxed">
                  Chi Chi founded Ideal Clarity Solutions LLC to do two kinds of work that turn out to be the same
                  work: helping people and businesses stop losing ground to the things that keep them stuck. Ideal
                  Clarity serves the person. OpsUnlock serves the business.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
