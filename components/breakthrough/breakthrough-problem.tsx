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
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">The Problem</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-accent text-balance">
              You Can&apos;t Think Your Way Past A Block
            </h2>
          </div>

          <Card className="p-8 sm:p-10 bg-muted/40 border border-border shadow-lg rounded-3xl mb-12 text-center">
            <p className="text-lg text-foreground/80 mb-6">You&apos;ve tried:</p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8 text-left">
              {tried.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-border">
                  <div className="p-2 rounded-lg bg-destructive/10 shrink-0">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  <span className="text-foreground/70">{item.text}</span>
                </div>
              ))}
            </div>

            <p className="text-xl font-bold text-accent">None of it worked.</p>
          </Card>

          <div className="text-center space-y-6">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Because the block isn&apos;t conscious. It&apos;s not something you can logic away.
            </p>
            <p className="font-serif text-xl sm:text-2xl font-bold text-accent">
              It&apos;s a belief that feels like a fact.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {beliefs.map((belief, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-primary/10 text-primary font-medium rounded-full text-sm italic"
                >
                  {belief}
                </span>
              ))}
            </div>

            <p className="text-lg text-foreground/80 leading-relaxed mt-8">
              These feel true. So your brain protects you by keeping you in planning mode.
            </p>
            <p className="text-xl font-bold text-primary">
              The way past it: name the thing, find the real block, expose the pattern, rewire the belief — then move.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
