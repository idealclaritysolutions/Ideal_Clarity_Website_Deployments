import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Clock, HeartHandshake, Compass } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-accent via-accent/95 to-accent/90 text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">
          Complimentary 45-Minute Conversation
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-6 text-balance">
          Ready To Stop Postponing And Start Building?
        </h2>
        <p className="text-xl mb-4 opacity-95 max-w-3xl mx-auto leading-relaxed">
          Let&apos;s find the move you are ready to make. In one focused, honest conversation, I&apos;ll help you
          identify what&apos;s actually blocking you and take a clear next step.
        </p>
        <p className="text-lg mb-12 opacity-85 max-w-2xl mx-auto">
          No pitch. No pressure. Just clarity on what&apos;s in your way and how to remove it.
        </p>

        <Card className="max-w-2xl mx-auto p-8 sm:p-10 bg-white border-0 shadow-2xl rounded-3xl">
          <Button
            asChild
            size="lg"
            className="text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6 h-auto rounded-full bg-primary hover:bg-primary/90 text-white shadow-xl hover:shadow-2xl transition-all w-full font-bold whitespace-normal text-center leading-snug"
          >
            <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {CTA_LABEL}
            </Link>
          </Button>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-foreground/70 text-sm sm:text-base font-medium">
            <span className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              45 minutes
            </span>
            <span className="hidden sm:inline text-muted-foreground">|</span>
            <span className="flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-primary" />
              Complimentary
            </span>
            <span className="hidden sm:inline text-muted-foreground">|</span>
            <span className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-primary" />
              Leave with one clear next step
            </span>
          </div>
        </Card>
      </div>
    </section>
  )
}
