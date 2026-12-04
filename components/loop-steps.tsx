"use client"

import { useEffect, useRef, useState } from "react"

type LoopStep = { text: string; timing: string }

// The three Planning Loop beats, highlighted one at a time in sequence so
// the loop visibly goes around. The cycle only runs while the section is
// on screen, and never for reduced-motion visitors (all beats stay
// neutral). Copy is passed in from the server component, unchanged.
export function LoopSteps({ steps }: { steps: LoopStep[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [cycling, setCycling] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!("IntersectionObserver" in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setCycling(entry.isIntersecting)
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!cycling) return
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % steps.length)
    }, 1200)
    return () => window.clearInterval(id)
  }, [cycling, steps.length])

  return (
    <div
      ref={ref}
      className={`grid md:grid-cols-3 gap-10 md:gap-8 max-w-5xl mx-auto mb-16 ${cycling ? "loop-cycle-on" : ""}`}
    >
      {steps.map((step, i) => (
        <div
          key={step.timing}
          className={`loop-beat text-center md:text-left rounded-2xl px-4 py-4 sm:px-5 ${
            cycling && active === i ? "loop-beat-active" : ""
          }`}
        >
          <div className="loop-beat-text">
            <p className="text-xs uppercase tracking-wider text-orange-dark font-bold mb-3">{step.timing}</p>
            <p className="font-serif text-xl text-navy italic leading-relaxed">{step.text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
