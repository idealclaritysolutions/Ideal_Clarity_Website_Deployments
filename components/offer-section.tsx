import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CALENDLY_URL, CTA_LABEL, GUARANTEE_TEXT, LAUNCHED_DEFINITION } from "@/lib/cta"

export function OfferSection() {
  const included = [
    "8 weekly 1:1 coaching sessions (60 minutes each)",
    "A daily practice between sessions — breathwork to calm your nervous system, then evidence-based work to rewire the belief (10–15 minutes a day)",
    "Direct access between sessions — text or call when the loop tries to restart",
    "A clear, structured plan that fits your real life",
    "Accountability to actually do the thing — I don't let you hide",
    "The launch guarantee, below. In writing, from day one.",
  ]

  return (
    <section id="offer" className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">The Program</p>
            <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] mb-5">
              Dream Accelerator™: From Stuck to Launched
            </h2>
            <p className="text-lg text-body-muted leading-relaxed max-w-3xl mx-auto">
              Eight weeks. One finish line: the thing you&apos;ve been postponing — a business, a book, a podcast, a
              nonprofit, or the idea you can&apos;t shake — launched, out in the world.
            </p>
          </div>

          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-5 max-w-4xl mx-auto mb-16">
            {included.map((text) => (
              <li key={text} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                <p className="text-body leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>

          <div className="bg-cream-tint border border-hairline rounded-3xl p-8 sm:p-12 text-center">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">My Launch Guarantee</p>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-navy leading-snug max-w-3xl mx-auto mb-5">
              {GUARANTEE_TEXT}
            </p>
            <p className="text-body-muted leading-relaxed max-w-2xl mx-auto mb-10">{LAUNCHED_DEFINITION}</p>

            <Button
              asChild
              size="lg"
              className="rounded-full bg-primary hover:bg-orange-dark text-white font-semibold px-9 py-4 h-auto text-base sm:text-lg whitespace-normal text-center leading-snug"
            >
              <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                {CTA_LABEL}
              </Link>
            </Button>
            <p className="mt-5">
              <Link href="/programs" className="text-orange-dark underline-offset-4 hover:underline font-medium">
                See the full 8-week arc
              </Link>
            </p>
            <p className="text-sm text-body-muted mt-6">
              Dream Accelerator™ starts with a conversation, not a checkout. If it&apos;s your right next move,
              I&apos;ll tell you on the call.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
