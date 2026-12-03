import { Card } from "@/components/ui/card"
import { X, Check } from "lucide-react"

export function MethodWhy() {
  const mostCoaches = [
    { text: 'Tell you to "just start"', result: "(doesn't remove the block)" },
    { text: "Give you tactics", result: "(doesn't address why you can't execute the tactics)" },
    { text: 'Work on "confidence"', result: "(confidence doesn't dismantle beliefs)" },
  ]

  const method = [
    { text: "Names the thing and finds the REAL block", result: "(not the surface excuse)" },
    { text: "Dismantles it systematically", result: "(daily breathwork + evidence work)" },
    { text: "Ends in action, not insight", result: "(you ship the first piece, then you launch)" },
  ]

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">What Makes This Different</p>
            <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] text-balance">
              Why This Works When Other Things Don&apos;t
            </h2>
            <p className="text-lg text-body-muted mt-5 max-w-2xl mx-auto leading-relaxed">
              Most programs give you more information. I remove what&apos;s blocking you from using the information
              you already have.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Most Coaches */}
            <Card className="p-8 bg-mist border border-hairline shadow-[0_1px_3px_rgba(16,40,68,0.05)] rounded-3xl">
              <h3 className="font-serif text-xl font-bold text-navy mb-6">Most coaches:</h3>
              <ul className="space-y-4">
                {mostCoaches.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-mist shrink-0 mt-0.5">
                      <X className="w-4 h-4 text-body-muted/60" />
                    </div>
                    <div>
                      <span className="text-body">{item.text}</span>
                      <span className="text-body-muted text-sm ml-1">{item.result}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>

            {/* The Ideal Clarity Method™ */}
            <Card className="p-8 bg-cream-tint border border-hairline shadow-[0_1px_3px_rgba(16,40,68,0.05)] rounded-3xl">
              <h3 className="font-serif text-xl font-bold text-navy mb-6">The Ideal Clarity Method™:</h3>
              <ul className="space-y-4">
                {method.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <div>
                      <span className="text-body font-medium">{item.text}</span>
                      <span className="text-body-muted text-sm ml-1">{item.result}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <p className="text-center font-serif text-xl sm:text-2xl font-bold text-navy mt-12">
            You don&apos;t &quot;get over&quot; the block. You remove it.
          </p>
        </div>
      </div>
    </section>
  )
}
