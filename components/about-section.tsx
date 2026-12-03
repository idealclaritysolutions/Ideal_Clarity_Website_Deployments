import Image from "next/image"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL, METHOD_STEPS } from "@/lib/cta"

export function AboutSection() {
  const iKnow = [
    "How to structure your day when you work 9-5",
    "How to build visibility without your employer freaking out",
    "How to get clients through conversations (not complicated marketing)",
    'How to handle the guilt, exhaustion, and "am I being disloyal?" feelings',
    'When "I don\'t know my niche" is real confusion vs. a block',
  ]

  return (
    <section id="about" className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">Who You&apos;ll Meet</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-accent text-balance">Why Work With Me?</h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="overflow-hidden bg-white shadow-xl border border-border rounded-3xl">
            <div className="grid lg:grid-cols-5 gap-8 p-8 sm:p-12">
              {/* Image Column */}
              <div className="lg:col-span-2 flex flex-col items-center lg:items-start">
                <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-lg mb-6">
                  <Image src="/images/portrait.jpg" alt="Chidinma 'Chi-Chi' Jones" fill className="object-cover" />
                </div>
                <div className="text-center lg:text-left">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-1">Chi-Chi Jones</h3>
                  <p className="text-lg text-primary font-medium">Mindset &amp; Momentum Coach</p>
                  <p className="text-foreground/60">Founder, Ideal Clarity Solutions LLC</p>
                </div>
              </div>

              {/* Content Column */}
              <div className="lg:col-span-3 space-y-8">
                {/* Built it without blowing up her life */}
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-accent mb-4">
                    I&apos;ve Been Exactly Where You Are
                  </h3>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    My background is fifteen-plus years of corporate leadership, including nearly a decade at a
                    Fortune 500 company. And for over a decade, I postponed the thing I knew I was called to —
                    coaching. I wanted the perfect plan, the right certification, the right moment. I kept saying,
                    &quot;Maybe next year.&quot;
                  </p>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    I broke through it — not by leaving my job or throwing my life into chaos, but by doing the same
                    work I now do with my clients: identifying the real block, and removing it. That experience means
                    I know:
                  </p>
                  <ul className="space-y-2">
                    {iKnow.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Proprietary Methodology */}
                <div className="pt-6 border-t border-border">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-accent mb-4">
                    A Method I Built From My Own Breakthrough
                  </h3>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    The Ideal Clarity Method™ isn&apos;t borrowed from someone else. It&apos;s what I created to break
                    through my own blocks — six steps, one flywheel:
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-4">
                    {METHOD_STEPS.map((step) => (
                      <li key={step.n} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">{step.n}</span>
                        </div>
                        <span className="text-foreground/80 font-medium">{step.name}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/how-it-works" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline underline-offset-4">
                    See how the method works
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Won't Let You Hide */}
                <div className="pt-6 border-t border-border">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-accent mb-4">
                    I Won&apos;t Let You Hide
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    Other coaches let you stay in &quot;I&apos;m working on it&quot; mode for months. I don&apos;t. In
                    Dream Accelerator™: From Stuck to Launched, by the end of week eight your thing exists in the
                    world. No more delays.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6 h-auto rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all font-bold whitespace-normal text-center leading-snug"
            >
              <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                {CTA_LABEL}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
