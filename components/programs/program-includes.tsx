import { Calendar, Wind, MessageSquare, Map, Users, ShieldCheck } from "lucide-react"

export function ProgramIncludes() {
  const includes = [
    { icon: Calendar, text: "8 weekly 1:1 coaching sessions (60 minutes each)" },
    {
      icon: Wind,
      text: "A daily practice between sessions — breathwork to calm your nervous system, then evidence-based work to rewire the belief (10–15 minutes a day)",
    },
    {
      icon: MessageSquare,
      text: "Direct access between sessions — text or call when the loop tries to restart, so you're never stuck alone mid-week",
    },
    {
      icon: Map,
      text: "A clear, structured plan that fits your real life — your job, your family, your schedule",
    },
    { icon: Users, text: "Accountability to execute (I don't let you delay, and I don't let you hide)" },
  ]

  return (
    <section className="py-24 sm:py-32 bg-cream">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
              What&apos;s Included
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy tracking-tight leading-[1.1] text-balance">
              Everything You Need To Launch
            </h2>
          </div>

          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {includes.map((item, index) => (
              <li key={index} className="flex items-start gap-4">
                <item.icon className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
                <p className="text-body leading-relaxed">{item.text}</p>
              </li>
            ))}
            <li className="flex items-start gap-4">
              <ShieldCheck className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
              <p className="text-body leading-relaxed">
                Plus the launch guarantee: if you haven&apos;t launched by the end of week eight, I keep coaching you,
                free, until you do.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
