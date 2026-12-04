import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { PatternSection } from "@/components/pattern-section"
import { MethodSection } from "@/components/method-section"
import { OfferSection } from "@/components/offer-section"
import { ForYouSection } from "@/components/for-you-section"
import { Testimonial } from "@/components/testimonial"
import { AboutSection } from "@/components/about-section"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import { Reveal } from "@/components/reveal"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Reveal>
          <PatternSection />
        </Reveal>
        <Reveal>
          <MethodSection />
        </Reveal>
        <Reveal>
          <OfferSection />
        </Reveal>
        <Reveal>
          <ForYouSection />
        </Reveal>
        <Reveal>
          <Testimonial />
        </Reveal>
        <Reveal>
          <AboutSection />
        </Reveal>
        <Reveal>
          <FinalCTA />
        </Reveal>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}
