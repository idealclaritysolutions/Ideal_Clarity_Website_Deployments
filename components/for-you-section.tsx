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
    <section className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">Is This The Right Conversation For You?</p>
            <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1]">
              Let&apos;s Be Honest About Fit
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div className="py-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-6 text-navy">This Is For You If:</h3>
              <ul className="space-y-4">
                {forYou.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <p className="text-body leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-hairline shadow-[0_1px_3px_rgba(16,40,68,0.05)]">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-6 text-navy">This Is NOT For You If:</h3>
              <ul className="space-y-4">
                {notForYou.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-body-muted/60 shrink-0 mt-0.5" />
                    <p className="text-body-muted leading-relaxed">{item}</p>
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
