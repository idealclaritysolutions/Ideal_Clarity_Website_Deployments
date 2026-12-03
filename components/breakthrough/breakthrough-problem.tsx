import { Card } from "@/components/ui/card"
import { BookOpen, ListChecks, Zap, Users, X } from "lucide-react"

export function MethodProblem() {
  const tried = [
    { icon: BookOpen, text: "Consuming more content" },
    { icon: ListChecks, text: "Making more plans" },
    { icon: Zap, text: 'Telling yourself to "just do it"' },
    { icon: Users, text: 'Talking to friends who say "you should just start"' },
  ]

  const beliefs = [
    '"If I choose the wrong niche, I\'ll waste years."',
    '"People won\'t take me seriously without credentials."',
    '"I can\'t succeed at both my job and my business."',
  ]

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">The Problem</p>
            <h2 className="font-serif font-bold text-navy tracking-tight text-4xl sm:text-5xl leading-[1.1] text-balance">
              You Can&apos;t Think Your Way Past A Block
            </h2>
          </div>

          <Card className="p-8 sm:p-10 bg-mist border border-hairline shadow-[0_1px_3px_rgba(16,40,68,0.05)] rounded-3xl mb-10 text-center">
            <p className="text-lg text-body-muted mb-6">You&apos;ve tried:</p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8 text-left">
              {tried.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-hairline">
                  <div className="p-2 rounded-full bg-mist shrink-0">
                    <X className="w-4 h-4 text-body-muted/60" />
                  </div>
                  <span className="text-body-muted">{item.text}</span>
                </div>
              ))}
            </div>

            <p className="text-xl font-bold text-navy">None of it worked.</p>
          </Card>

          <div className="text-center space-y-5">
            <p className="text-lg text-body-muted leading-relaxed">
              Because the block isn&apos;t conscious. It&apos;s not something you can logic away.
            </p>
            <p className="font-serif text-xl sm:text-2xl font-bold text-navy">
              It&apos;s a belief that feels like a fact.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {beliefs.map((belief, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-cream-tint text-navy border border-hairline font-medium rounded-full text-sm italic"
                >
                  {belief}
                </span>
              ))}
            </div>

            <p className="text-lg text-body-muted leading-relaxed mt-6">
              These feel true. So your brain protects you by keeping you in planning mode.
            </p>
            <p className="text-xl font-semibold text-orange-dark">
              The way past it: name the thing, find the real block, expose the pattern, rewire the belief — then move.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
