import Link from "next/link"
import { Mail, MessageCircle, Linkedin, Instagram, MessageSquare, Eye, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function ContactInfo() {
  const callSteps = [
    { icon: MessageSquare, title: "You'll tell me:", items: ["How long you've been planning to start", "What you think is stopping you", "What you've already tried"] },
    { icon: Eye, title: "I'll show you:", items: ["The pattern you can't see from inside", "What's actually blocking you (it's usually not what you think)", "How we'd work together to remove it"] },
    { icon: Users, title: "We'll determine:", items: ["If this program is right for you", "If now is the right time", "What your next step is (whether that's enrolling or not)"] },
  ]

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">The Next Chapter Conversation</p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy mb-4 tracking-tight">What Happens On The Call</h2>
        <p className="text-body-muted leading-relaxed">45 minutes. Focused, honest, and about one thing: the idea you keep postponing.</p>
      </div>

      {/* What Happens on Call */}
      <div className="space-y-4">
        {callSteps.map((step, index) => (
          <Card key={index} className="p-6 bg-mist border border-hairline rounded-3xl shadow-none">
            <div className="flex items-start gap-4">
              <step.icon className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-navy mb-2">{step.title}</p>
                <ul className="space-y-1.5">
                  {step.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-body-muted leading-relaxed">
                      <span className="text-gold-dark mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* No Pitch Promise */}
      <Card className="p-7 bg-cream border border-hairline rounded-3xl shadow-none">
        <p className="font-serif text-lg font-bold text-navy mb-2">No pitch. No pressure. Just clarity.</p>
        <p className="text-body-muted text-sm leading-relaxed">
          If it&apos;s a fit and you&apos;re ready, you can enroll on the call.
          If it&apos;s not a fit, I&apos;ll tell you honestly and point you in the right direction.
        </p>
      </Card>

      {/* CTA - Book Your Conversation */}
      <div className="bg-cream-tint p-7 rounded-3xl border border-hairline">
        <h3 className="font-serif text-xl font-bold text-navy mb-2">Book Your Call</h3>
        <p className="text-sm text-body-muted mb-5">Complimentary · 45 minutes · No pitch, no pressure</p>
        <Button asChild size="lg" className="w-full rounded-full bg-primary hover:bg-orange-dark text-white font-semibold h-auto py-4 whitespace-normal text-center leading-snug">
          <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            {CTA_LABEL}
          </Link>
        </Button>
      </div>

      {/* Other Ways to Reach Me */}
      <div className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-navy mb-4">Other Ways To Reach Me</h3>

        <Link
          href="mailto:idealclaritysolutions@gmail.com"
          className="flex items-start gap-4 p-5 rounded-2xl border border-hairline hover:border-gold-dark/50 hover:bg-cream transition-all group"
        >
          <Mail className="w-5 h-5 text-orange-dark mt-0.5" />
          <div>
            <div className="font-semibold text-navy mb-1">Email</div>
            <div className="text-sm text-body-muted">idealclaritysolutions@gmail.com</div>
          </div>
        </Link>

        <Link
          href="https://instagram.com/idealclarity"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-4 p-5 rounded-2xl border border-hairline hover:border-gold-dark/50 hover:bg-cream transition-all group"
        >
          <Instagram className="w-5 h-5 text-orange-dark mt-0.5" />
          <div>
            <div className="font-semibold text-navy mb-1">Instagram</div>
            <div className="text-sm text-body-muted">@idealclarity</div>
          </div>
        </Link>

        <Link
          href="https://www.linkedin.com/in/chidinma-cynthia-jones-csm-psm-bb78aa15a"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-4 p-5 rounded-2xl border border-hairline hover:border-gold-dark/50 hover:bg-cream transition-all group"
        >
          <Linkedin className="w-5 h-5 text-orange-dark mt-0.5" />
          <div>
            <div className="font-semibold text-navy mb-1">LinkedIn</div>
            <div className="text-sm text-body-muted">Connect professionally</div>
          </div>
        </Link>

        <Link
          href="https://wa.me/14796575461"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-4 p-5 rounded-2xl border border-hairline hover:border-gold-dark/50 hover:bg-cream transition-all group"
        >
          <MessageCircle className="w-5 h-5 text-orange-dark mt-0.5" />
          <div>
            <div className="font-semibold text-navy mb-1">WhatsApp</div>
            <div className="text-sm text-body-muted">Chat with me directly</div>
          </div>
        </Link>
      </div>
    </div>
  )
}
