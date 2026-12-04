import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import { ProgramsHero } from "@/components/programs/programs-hero"
import { ProgramWeeks } from "@/components/programs/program-weeks"
import { ProgramIncludes } from "@/components/programs/program-includes"
import { ProgramGuarantee } from "@/components/programs/program-success"
import { ProgramForYou } from "@/components/programs/program-for-you"
import { ProgramFaq } from "@/components/programs/program-faq"
import { ProgramNextSteps } from "@/components/programs/program-next-steps"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Dream Accelerator™: From Stuck to Launched — Programs | Ideal Clarity Solutions LLC",
  description:
    "Dream Accelerator™: From Stuck to Launched is an 8-week 1:1 coaching program built on The Ideal Clarity Method™. Remove the block, ship the first piece, and launch — guaranteed, or I keep coaching you free until you do.",
}

export default function ProgramsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <ProgramsHero />
        <Reveal>
          <ProgramWeeks />
        </Reveal>
        <Reveal>
          <ProgramIncludes />
        </Reveal>
        <Reveal>
          <ProgramGuarantee />
        </Reveal>
        <Reveal>
          <ProgramForYou />
        </Reveal>
        <Reveal>
          <ProgramFaq />
        </Reveal>
        <Reveal>
          <ProgramNextSteps />
        </Reveal>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}
