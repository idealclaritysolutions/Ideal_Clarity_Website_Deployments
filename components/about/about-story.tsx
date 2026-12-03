import Image from "next/image"
import { Card } from "@/components/ui/card"

export function AboutStory() {
  const excuses = [
    '"I should get certified first."',
    '"I need to build the perfect website."',
    '"I should save more money before I launch."',
    '"I need to figure out my exact niche."',
  ]

  const fears = [
    "Being visible",
    "Being judged",
    "Failing publicly",
    "Finding out I wasn't actually good enough",
  ]

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start mb-20">
            {/* Image */}
            <div className="lg:col-span-2">
              <div className="relative max-w-sm mx-auto lg:mx-0">
                <div
                  className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-gold"
                  aria-hidden="true"
                />
                <div className="relative aspect-square rounded-[2rem] overflow-hidden">
                  <Image
                    src="/images/portrait.jpg"
                    alt="Chidinma 'Chi-Chi' Jones"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div className="lg:col-span-3 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy">My Story</h2>

              <p className="text-lg text-body-muted leading-relaxed">
                I spent over a decade knowing I was called to help people get unstuck.
              </p>

              <p className="text-lg text-body-muted leading-relaxed">
                I had the experience. 15+ years in corporate, nearly 10 of those at a Fortune 1 company. I&apos;d built systems, led teams, solved complex problems.
              </p>

              <p className="text-lg text-body-muted leading-relaxed">
                I knew I could help people. I knew what I wanted to build.
              </p>

              <p className="text-xl font-bold text-orange-dark">
                But I couldn&apos;t make myself start.
              </p>
            </div>
          </div>

          {/* The Excuses */}
          <Card className="p-8 sm:p-12 bg-cream border border-hairline rounded-3xl shadow-none">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {excuses.map((excuse, index) => (
                <p key={index} className="font-serif text-lg text-navy/80 italic">
                  {excuse}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t border-hairline">
              <p className="text-lg text-body-muted leading-relaxed mb-4">
                The reasons sounded logical. They felt responsible.
              </p>
              <p className="text-lg font-semibold text-navy leading-relaxed">
                But they were covering up what I was actually afraid of:
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {fears.map((fear, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-cream-tint text-navy border border-hairline font-medium rounded-full text-sm"
                  >
                    {fear}
                  </span>
                ))}
              </div>

              <p className="mt-7 text-lg text-body-muted leading-relaxed">
                And as long as I stayed in &quot;preparation mode,&quot; I was safe from those fears.
              </p>
              <p className="text-xl font-bold text-navy mt-4">
                But I was also stuck.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
