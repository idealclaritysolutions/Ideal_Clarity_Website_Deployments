import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

const OUTCOMES = [
  {
    n: "01",
    title: "Understand what is really keeping you stuck",
    text: "Identify the real source of hesitation beneath the logical, responsible reasons you have been giving yourself.",
  },
  {
    n: "02",
    title: "Separate facts from fear",
    text: "See which concerns deserve a practical response — and which ones are quietly protecting you from being seen trying.",
  },
  {
    n: "03",
    title: "Take a clear next step",
    text: "Leave with one meaningful action that fits your real life and begins turning the idea into something real.",
  },
]

export function ProgramNextSteps() {
  return (
    <section className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
            What Happens On The Call
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy tracking-tight leading-[1.1] mb-6 text-balance">
            Your Next Step Is A Conversation
          </h2>
          <p className="text-lg text-body-muted mb-12 leading-relaxed max-w-2xl mx-auto">
            Dream Accelerator™ starts with a complimentary 45-minute Next Chapter Conversation. Walk away ready to
            move:
          </p>

          <div className="grid sm:grid-cols-3 gap-5 mb-12 text-left">
            {OUTCOMES.map((item) => (
              <div
                key={item.n}
                className="p-6 rounded-3xl border border-hairline bg-white shadow-[0_1px_3px_rgba(16,40,68,0.05)]"
              >
                <span className="font-serif text-3xl font-bold text-gold-dark block mb-3">{item.n}</span>
                <h3 className="font-bold text-navy mb-2 leading-snug">{item.title}</h3>
                <p className="text-body-muted text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 mb-10">
            <p className="text-lg font-semibold text-navy">No pitch. No pressure. Just clarity.</p>
            <p className="text-body-muted leading-relaxed">
              If it&apos;s a fit and you&apos;re ready, I&apos;ll tell you how we&apos;d work together. If it&apos;s not
              a fit, I&apos;ll tell you honestly and point you in the right direction.
            </p>
          </div>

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
      </div>
    </section>
  )
}
