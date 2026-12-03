import { Card } from "@/components/ui/card"
import { Calendar, Wind, MessageSquare, Map, Users } from "lucide-react"

export function ProgramIncludes() {
  const includes = [
    { icon: Calendar, text: "8 weekly 1:1 coaching sessions (60 minutes each)" },
    { icon: Wind, text: "A daily practice between sessions — breathwork to calm your nervous system, then evidence-based work to rewire the belief (10–15 minutes a day)" },
    { icon: MessageSquare, text: "Voxer access between sessions, so you're never stuck alone mid-week" },
    { icon: Map, text: "A clear, structured plan that fits your real life — your job, your family, your schedule" },
    { icon: Users, text: "Accountability to execute (I don't let you delay, and I don't let you hide)" },
  ]

  return (
    <section className="py-20 sm:py-28 bg-accent text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">What&apos;s Included</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-balance">
              Everything You Need To Launch
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {includes.map((item, index) => (
              <Card key={index} className="p-6 bg-white/[0.06] border border-white/10 flex items-start gap-4 rounded-2xl">
                <div className="p-2 rounded-lg bg-primary/20 shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-white/90 leading-relaxed">{item.text}</p>
              </Card>
            ))}
            <Card className="p-6 bg-primary/15 border border-primary/30 flex items-start gap-4 rounded-2xl">
              <div className="p-2 rounded-lg bg-primary/25 shrink-0">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <p className="text-white/90 leading-relaxed">
                Plus the launch guarantee: if you haven&apos;t launched by the end of week eight, I keep coaching you,
                free, until you do.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
