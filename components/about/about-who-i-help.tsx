import { Check, X, Calendar } from "lucide-react"
import Image from "next/image"

export function AboutWhoIHelp() {
  const iHelp = [
    "Have been planning to start a business for 6+ months",
    "Know WHAT to do but can't make themselves DO it",
    'Keep finding new "logical reasons" to delay',
    "Want to build while employed (not quit and hope)",
    "Are tired of the planning loop and ready to execute",
  ]

  const dontHelp = [
    "People who genuinely don't know what they want to build (you need exploration, not execution)",
    "People looking for Instagram tactics or marketing funnels (I'm not a marketing coach)",
    "People who aren't ready to launch within eight weeks (this program forces action)",
  ]

  const schedule = [
    { time: "5:30 AM", activity: "Writing content before work" },
    { time: "8:00 AM", activity: "The workday starts" },
    { time: "12:30 PM", activity: "Client call on lunch break" },
    { time: "8:00 PM", activity: "Building Ideal Clarity" },
  ]

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* What I Do Now */}
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy mb-7 tracking-tight">What I Do Now</h2>
            <p className="text-lg text-body-muted leading-relaxed max-w-3xl mx-auto">
              I help corporate professionals who&apos;ve been stuck in planning mode for 6+ months do the same thing.
            </p>
            <p className="text-lg text-body-muted leading-relaxed max-w-3xl mx-auto mt-4">
              I don&apos;t teach you how to start a business. <span className="font-semibold text-navy">You already know how.</span>
            </p>
            <p className="text-xl font-bold text-orange-dark mt-6 max-w-3xl mx-auto leading-relaxed">
              I identify the block keeping you from doing what you already know how to do, then help you remove it.
            </p>
            <p className="text-lg text-body-muted mt-3">Then you execute.</p>
          </div>

          {/* Currently Building */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            <div>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">How I Built This</p>
              <p className="text-lg text-body-muted leading-relaxed mb-4">
                I built Ideal Clarity alongside a demanding corporate career — not by leaving my job, and not by
                throwing my life into chaos.
              </p>
              <p className="text-lg font-semibold text-navy mb-8 leading-relaxed">
                I&apos;m not teaching theory. I&apos;m teaching what worked, from inside the same constraints you have.
              </p>

              <div className="bg-mist rounded-3xl p-7 border border-hairline">
                <p className="text-sm font-bold text-navy mb-5 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gold-dark" />
                  Every Tuesday:
                </p>
                <div className="space-y-3.5">
                  {schedule.map((item, index) => (
                    <div key={index} className="flex items-center gap-5">
                      <span className="text-sm font-semibold text-orange-dark w-20 shrink-0">{item.time}</span>
                      <span className="text-body-muted">{item.activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-7 text-lg text-body-muted leading-relaxed">
                This is what building alongside a career actually looks like. <span className="font-semibold text-body">Fragmented. Exhausting. Strategic.</span>
              </p>
              <p className="text-lg font-bold text-orange-dark mt-2">
                But it&apos;s working. Because I removed the blocks first.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-[0_1px_3px_rgba(16,40,68,0.05)]">
                <Image
                  src="/images/me-presenting.jpg"
                  alt="Presenting on getting unstuck and taking action"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Who I Help / Don't Help */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <div className="p-8 sm:p-10 rounded-3xl bg-cream border border-hairline">
              <h3 className="font-serif text-2xl font-bold mb-3 text-navy">Who I Help</h3>
              <p className="text-body-muted mb-6">I work with corporate professionals who:</p>
              <ul className="space-y-3.5">
                {iHelp.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <p className="text-body leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-hairline">
              <h3 className="font-serif text-2xl font-bold mb-6 text-navy">Who I DON&apos;T Help</h3>
              <ul className="space-y-3.5">
                {dontHelp.map((item, index) => (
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
