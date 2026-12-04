import type { Metadata } from "next"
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
        <section className="bg-cream">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
                Ideal Clarity Solutions LLC
              </p>
              <h1 className="font-serif font-bold text-navy tracking-tight text-5xl sm:text-6xl leading-[1.06] mb-6">
                One company. Two ways we help.
              </h1>
              <div className="h-px w-12 bg-gold mx-auto mb-7" aria-hidden="true" />
              <p className="text-xl text-body-muted leading-relaxed max-w-2xl mx-auto">
                Ideal Clarity Solutions LLC is the home of two divisions: Ideal Clarity, a coaching practice, and
                OpsUnlock, operations automation for local businesses. Choose the one you came for.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-24">
            <DivisionPanels />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
