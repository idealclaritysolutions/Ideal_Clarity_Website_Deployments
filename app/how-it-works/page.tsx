import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import { MethodHero } from "@/components/breakthrough/breakthrough-hero"
import { MethodProblem } from "@/components/breakthrough/breakthrough-problem"
import { MethodSteps } from "@/components/breakthrough/breakthrough-protocol"
import { MethodWhy } from "@/components/breakthrough/breakthrough-why"
import { MethodScenarios } from "@/components/breakthrough/breakthrough-after"
import { MethodCTA } from "@/components/breakthrough/breakthrough-cta"

export const metadata: Metadata = {
  title: "How It Works — The Ideal Clarity Method™ | Ideal Clarity Solutions LLC",
  description:
    "The Ideal Clarity Method™: six steps — Define, Diagnose, Decode, Rebuild, Design, Do — that remove the block keeping you from the thing you keep postponing, with weekly 1:1 sessions, a daily breathwork and evidence practice, and text or call support between sessions.",
}

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <MethodHero />
        <MethodProblem />
        <MethodSteps />
        <MethodWhy />
        <MethodScenarios />
        <MethodCTA />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}
