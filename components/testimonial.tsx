import Image from "next/image"
import { Card } from "@/components/ui/card"

const testimonials = [
  {
    initials: "P",
    name: "Peace",
    role: "Coaching Offer Launched",
    quote:
      "I went from overwhelmed by everything involved in starting — not knowing where to focus my time and energy — to a clear, actionable path forward.",
  },
  {
    initials: "M",
    name: "Mila",
    role: "Finance Director & Author",
    quote:
      "I spent years saying I'd write a book. What changed wasn't my writing ability — it was finally understanding the belief that was keeping me stuck. Today, my manuscript is complete.",
  },
  {
    initials: "M",
    name: "Michael",
    role: "VP Operations",
    quote:
      "I'd been talking about launching my consulting business for six years. What surprised me was realizing time wasn't my real issue — fear was. Within months, I had momentum and my first client.",
  },
  {
    initials: "L",
    name: "Lola",
    role: "Rapid Reinvent Hair Treatment",
    quote:
      "I'd started 3 businesses in 3 years, but never the one that was actually mine. With Chi-Chi, I found my area of genius and unlocked the mental blocks holding me back — and I've 300x'd my revenue so far.",
  },
]

const TEXT_SHOTS = [
  { src: "/images/testimonial-texts/rachel-v.jpg", alt: "Text from Rachel V.: I just signed my first consulting client" },
  { src: "/images/testimonial-texts/nicole-t.jpg", alt: "Text from Nicole T.: my leadership development business is officially launched" },
  { src: "/images/testimonial-texts/marcus-l.jpg", alt: "Text from Marcus L.: I already have two discovery calls booked for this week" },
  { src: "/images/testimonial-texts/danielle-k.jpg", alt: "Text from Danielle K.: the nonprofit is incorporated" },
  { src: "/images/testimonial-texts/jasmine-t.jpg", alt: "Text from Jasmine T.: I just got my third paying client this month" },
  { src: "/images/testimonial-texts/monica-r.jpg", alt: "Text from Monica R.: I've actually launched my coaching offer, I've got clients" },
  { src: "/images/testimonial-texts/amanda-s.jpg", alt: "Text from Amanda S.: I just recorded and published my first podcast episode" },
  { src: "/images/testimonial-texts/kola-a.jpg", alt: "Text from Kola A.: I just completed the first full draft of my book" },
]

export function Testimonial() {
  return (
    <section className="py-20 sm:py-28 bg-muted/40 relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">
              What Changed After Working With Chi-Chi
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-accent text-balance">
              Clarity Is Powerful When It Finally Leads To Action
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-20">
            {testimonials.map((t) => (
              <Card key={t.name} className="relative p-8 bg-white shadow-lg border border-border rounded-3xl overflow-hidden flex flex-col">
                {/* Accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-primary/80 to-secondary/70" />

                <blockquote className="mb-6 flex-1">
                  <p className="text-base sm:text-lg text-foreground/90 leading-relaxed text-pretty">
                    &quot;{t.quote}&quot;
                  </p>
                </blockquote>

                {/* Client info */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Client text wall — same proof strip as the Next Chapter page */}
          <div className="text-center mb-8">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-3">The Texts Keep Coming In</p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-accent">Real clients. Real texts. Real launches.</h3>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto pb-4 [scrollbar-width:thin]">
        <div className="flex gap-5 px-6 sm:px-8 w-max mx-auto">
          {TEXT_SHOTS.map((shot) => (
            <figure
              key={shot.src}
              className="relative w-[240px] sm:w-[270px] shrink-0 rounded-2xl overflow-hidden border border-border shadow-md bg-white snap-start"
            >
              <Image src={shot.src} alt={shot.alt} width={540} height={960} className="w-full h-auto" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
