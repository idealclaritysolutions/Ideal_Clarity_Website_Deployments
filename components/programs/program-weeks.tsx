import { Card } from "@/components/ui/card"
import { Compass, Search, Eye, RefreshCw, Map, Package, Repeat, Rocket } from "lucide-react"

const WEEKS = [
  {
    icon: Compass,
    week: "Week 1",
    title: "Name the Thing",
    step: "Define",
    description:
      "You say it out loud, in plain words: the business, the book, the podcast, the nonprofit — the actual thing. And in that first session, you and I agree on your specific finish line, the one the guarantee is measured against.",
    outcome: "By the end of this session, the thing has a name — and so does \"launched.\"",
  },
  {
    icon: Search,
    week: "Week 2",
    title: "Find the Real Constraint",
    step: "Diagnose",
    description:
      "We separate facts from fear. What's genuinely in the way — time, money, skill — and what's fear dressed up as logic? Most of what you thought was a constraint isn't.",
    outcome: "You'll see which concerns deserve a practical response — and which ones were protecting you from being seen.",
  },
  {
    icon: Eye,
    week: "Week 3",
    title: "Uncover the Belief",
    step: "Decode",
    description:
      "I expose the excuse pattern running the loop and the belief underneath it — the one that feels like a fact. Then you build the evidence case against it, with my help.",
    outcome: "The belief gets named, and the evidence work begins: daily, specific, undeniable.",
  },
  {
    icon: RefreshCw,
    week: "Week 4",
    title: "Become the Person",
    step: "Rebuild",
    description:
      "The identity shift. Breathwork and evidence work have been rewiring the belief daily; now we lock in who you're becoming — not who you've been — and you start moving like that person.",
    outcome: "You stop asking \"can I do this?\" and start asking \"what's the next move?\"",
  },
  {
    icon: Map,
    week: "Week 5",
    title: "Map the Plan",
    step: "Design",
    description:
      "We map the first moves that fit your real life — your job, your family, your schedule. No 10-step master plan. The right next step, then the one after that, all the way to your finish line.",
    outcome: "A clear, structured plan you can actually execute in the life you actually have.",
  },
  {
    icon: Package,
    week: "Week 6",
    title: "Ship the First Piece",
    step: "Do",
    description:
      "The first piece goes out into the world: the offer made, the page live, the episode recorded, the chapter sent. Imperfect. Scared. Done.",
    outcome: "The thing exists outside your head for the first time — and the flywheel starts turning.",
  },
  {
    icon: Repeat,
    week: "Week 7",
    title: "Get Your Reps In",
    step: "Do",
    description:
      "Repetition builds the evidence your brain can't argue with. More offers, more pages, more episodes — with Voxer support from me between sessions as the old loop tries to restart.",
    outcome: "Momentum compounds. Moving starts to feel normal instead of terrifying.",
  },
  {
    icon: Rocket,
    week: "Week 8",
    title: "Ship It",
    step: "Do",
    description:
      "Launch week. We cross the finish line we named in Week 1 — your thing, in the world, open for business. And if we haven't crossed it? My guarantee kicks in: I keep coaching you, free, until you do.",
    outcome: "Launched — or I keep coaching you until it is. Either way, you don't go back to postponing.",
  },
]

export function ProgramWeeks() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block bg-primary/10 px-5 py-2 rounded-full border border-primary/20 mb-6">
              <p className="text-sm font-bold text-primary uppercase tracking-wide">The 8-Week Arc</p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-4 text-accent text-balance">
              What Happens, Week By Week
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              Dream Accelerator™ runs on The Ideal Clarity Method™ — six steps across eight weeks, from naming the
              thing to shipping it.
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {WEEKS.map((week) => (
              <Card key={week.week} className="overflow-hidden bg-white border border-border shadow-md hover:shadow-lg transition-shadow rounded-3xl">
                <div className="p-7 sm:p-8">
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <week.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-[180px]">
                      <span className="text-sm font-bold text-primary uppercase tracking-wide">{week.week}</span>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-accent">{week.title}</h3>
                    </div>
                    <span className="px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-bold">
                      Method step: {week.step}
                    </span>
                  </div>
                  <p className="text-foreground/80 leading-relaxed mb-4">{week.description}</p>
                  <p className="text-foreground/90 font-medium p-4 bg-secondary/5 rounded-xl border border-secondary/20 leading-relaxed">
                    {week.outcome}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
