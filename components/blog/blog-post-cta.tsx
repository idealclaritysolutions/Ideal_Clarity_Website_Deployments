import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function BlogPostCTA() {
  return (
    <Card className="my-16 p-8 md:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20 rounded-3xl">
      <div className="text-center max-w-2xl mx-auto">
        <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-accent">Ready to Get Clear on Your Next Move?</h3>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Stop postponing it. Book your FREE Next Chapter Conversation — a complimentary 45-minute conversation —
          and let&apos;s figure out exactly what you need to do next.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-base sm:text-lg px-8 py-5 h-auto rounded-full gap-2 font-bold whitespace-normal text-center leading-snug">
            <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {CTA_LABEL}
              <ArrowRight className="w-5 h-5 shrink-0" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-base sm:text-lg px-8 py-5 h-auto rounded-full bg-transparent font-semibold">
            <Link href="/programs">See the Program</Link>
          </Button>
        </div>
      </div>
    </Card>
  )
}
