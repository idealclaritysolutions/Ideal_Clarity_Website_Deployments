import { Card } from "@/components/ui/card"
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
    <section className="py-20 sm:py-28 bg-gradient-to-br from-accent via-accent/95 to-accent/90 text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">
            What Happens On The Call
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-6 text-balance">
            Your Next Step Is A Conversation
          </h2>
          <p className="text-xl text-white/90 mb-12 leading-relaxed">
            Dream Accelerator™ starts with a complimentary 45-minute Next Chapter Conversation. Walk away ready to
            move:
          </p>

          <div className="grid sm:grid-cols-3 gap-5 mb-12 text-left">
            {OUTCOMES.map((item) => (
              <Card key={item.n} className="p-6 bg-white/[0.06] border border-white/10 rounded-2xl">
                <span className="font-serif text-3xl font-black text-primary block mb-3">{item.n}</span>
                <h3 className="font-bold text-white mb-2 leading-snug">{item.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{item.text}</p>
              </Card>
            ))}
          </div>

          <div className="space-y-3 mb-10">
            <p className="text-lg text-white/90 font-semibold">No pitch. No pressure. Just clarity.</p>
            <p className="text-white/70">
              If it&apos;s a fit and you&apos;re ready, I&apos;ll tell you how we&apos;d work together. If it&apos;s not
              a fit, I&apos;ll tell you honestly and point you in the right direction.
            </p>
          </div>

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
      </div>
    </section>
  )
}
