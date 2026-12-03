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
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">What Makes This Different</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-accent text-balance">
              Why This Works When Other Things Don&apos;t
            </h2>
            <p className="text-lg text-foreground/70 mt-5 max-w-2xl mx-auto leading-relaxed">
              Most programs give you more information. I remove what&apos;s blocking you from using the information
              you already have.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Most Coaches */}
            <Card className="p-8 bg-muted/40 border border-border rounded-3xl">
              <h3 className="font-serif text-xl font-bold text-accent mb-6">Most coaches:</h3>
              <ul className="space-y-4">
                {mostCoaches.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-destructive/10 shrink-0 mt-0.5">
                      <X className="w-4 h-4 text-destructive" />
                    </div>
                    <div>
                      <span className="text-foreground/80">{item.text}</span>
                      <span className="text-foreground/50 text-sm ml-1">{item.result}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>

            {/* The Ideal Clarity Method™ */}
            <Card className="p-8 bg-primary/5 border-2 border-primary/20 rounded-3xl">
              <h3 className="font-serif text-xl font-bold text-accent mb-6">The Ideal Clarity Method™:</h3>
              <ul className="space-y-4">
                {method.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-primary/20 shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <span className="text-foreground/90 font-medium">{item.text}</span>
                      <span className="text-foreground/60 text-sm ml-1">{item.result}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <p className="text-center font-serif text-xl sm:text-2xl font-bold text-primary mt-12">
            You don&apos;t &quot;get over&quot; the block. You remove it.
          </p>
        </div>
      </div>
    </section>
  )
}
