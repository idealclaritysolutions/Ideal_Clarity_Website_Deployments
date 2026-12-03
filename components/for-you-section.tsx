"use client"

import { Check, X } from "lucide-react"

export function ForYouSection() {
  const forYou = [
    "You're a high achiever with something you've been putting off for months — or years: a business, a book, a podcast, a nonprofit, or the idea you can't shake",
    "You're done with more planning, more courses, more \"someday\"",
    "You're willing to be honest about what's actually stopping you",
    "You want to start the thing — whether it stays a side hustle or becomes your full next chapter",
  ]

  const notForYou = [
    "You're looking for motivation, hype, or a cheerleader",
    "You want business plans and marketing tactics — that's the 10%. I work on the 90%",
    "You're not willing to look at the real reason you've been stuck",
    "You want a guarantee without doing the work",
  ]

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">Is This The Right Conversation For You?</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-accent text-balance">
              Let&apos;s Be Honest About Fit
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* This Is For You */}
            <div className="p-8 sm:p-10 rounded-3xl bg-secondary/5 border-2 border-secondary/20 shadow-sm">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-6 text-accent">This Is For You If:</h3>
              <ul className="space-y-4">
                {forYou.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-secondary/20 shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-secondary" />
                    </div>
                    <p className="text-foreground/80 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* This Is NOT For You */}
            <div className="p-8 sm:p-10 rounded-3xl bg-muted/50 border-2 border-border shadow-sm">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-6 text-accent">This Is NOT For You If:</h3>
              <ul className="space-y-4">
                {notForYou.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-destructive/10 shrink-0 mt-0.5">
                      <X className="w-4 h-4 text-destructive" />
                    </div>
                    <p className="text-foreground/70 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
