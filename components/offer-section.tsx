"use client"

import { Check, Calendar, Wind, MessageSquare, Map, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { CALENDLY_URL, CTA_LABEL, GUARANTEE_TEXT, LAUNCHED_DEFINITION } from "@/lib/cta"

export function OfferSection() {
  const included = [
    { icon: Calendar, text: "8 weekly 1:1 coaching sessions (60 minutes each)" },
    { icon: Wind, text: "A daily practice between sessions — breathwork to calm your nervous system, then evidence-based work to rewire the belief (10–15 minutes a day)" },
    { icon: MessageSquare, text: "Voxer access between sessions, so you're never stuck alone" },
    { icon: Map, text: "A clear, structured plan that fits your real life" },
    { icon: Check, text: "Accountability to actually do the thing — I don't let you hide" },
  ]

  return (
    <section id="offer" className="py-20 sm:py-28 bg-muted/40">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block bg-primary/10 px-5 py-2 rounded-full border border-primary/20 mb-6">
              <p className="text-sm font-bold text-primary uppercase tracking-wide">The Program</p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-5 text-balance text-accent">
              Dream Accelerator™: From Stuck to Launched
            </h2>
            <p className="text-xl sm:text-2xl text-foreground/75 max-w-3xl mx-auto leading-relaxed">
              Eight weeks. One finish line: the thing you&apos;ve been postponing — a business, a book, a podcast, a
              nonprofit, or the idea you can&apos;t shake — launched, out in the world.
            </p>
          </div>

          {/* What's Included */}
          <Card className="p-8 sm:p-12 bg-gradient-to-br from-accent to-accent/90 text-white mb-10 rounded-3xl border-0 shadow-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-8 text-center">What&apos;s Included</h3>
            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
              {included.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white/10 shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-white/90 leading-relaxed">{item.text}</p>
                </div>
              ))}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/10 shrink-0">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <p className="text-white/90 leading-relaxed">The launch guarantee, below. In writing, from day one.</p>
              </div>
            </div>
          </Card>

          {/* Social proof image */}
          <div className="my-10 rounded-3xl overflow-hidden shadow-xl relative aspect-[16/7]">
            <Image
              src="/images/taking-action.jpg"
              alt="Professional ready to take action on their goals"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-accent/70 to-transparent flex items-center">
              <div className="px-8 sm:px-14 max-w-lg">
                <p className="font-serif text-white text-2xl sm:text-3xl font-bold leading-snug text-balance">
                  Be the person who finally stops planning and starts doing.
                </p>
                <p className="text-white/85 mt-3 text-lg">Eight weeks from now, it can be launched.</p>
              </div>
            </div>
          </div>

          {/* Guarantee */}
          <Card className="p-8 sm:p-12 bg-white border-2 border-secondary/30 text-center rounded-3xl shadow-lg">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-secondary mb-4">My Launch Guarantee</p>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-accent leading-snug max-w-3xl mx-auto mb-5 text-balance">
              {GUARANTEE_TEXT}
            </p>
            <p className="text-foreground/70 leading-relaxed max-w-2xl mx-auto mb-10">{LAUNCHED_DEFINITION}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="text-base sm:text-lg font-bold px-8 py-5 sm:py-6 h-auto rounded-full bg-primary hover:bg-primary/90 text-white shadow-xl whitespace-normal text-center leading-snug"
              >
                <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  {CTA_LABEL}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base sm:text-lg px-8 py-5 sm:py-6 h-auto rounded-full border-2 border-accent text-accent hover:bg-accent/5 font-semibold"
              >
                <Link href="/programs">
                  See the Full 8-Week Arc
                </Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Dream Accelerator™ starts with a conversation, not a checkout. If it&apos;s your right next move,
              I&apos;ll tell you on the call.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
