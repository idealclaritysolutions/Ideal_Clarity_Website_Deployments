"use client"

import {
  Children,
  useEffect,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react"

// useLayoutEffect on the client (pending states land before paint), plain
// useEffect during SSR. Pending states are only applied after mount —
// without JS, every step renders fully lit with its gold numeral.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

// Scroll journey for the six Method steps: a thin gold rail alongside the
// steps fills with scroll progress, and each step activates (full opacity,
// gold numeral) as it approaches the viewport center. Activation latches —
// once a step is active, it and every step before it stay active.
export function MethodJourney({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const stepRefs = useRef<Array<HTMLDivElement | null>>([])
  const maxActiveRef = useRef(-1)

  useIsoLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      // No pending states, no animation — just show the rail complete.
      if (fillRef.current) fillRef.current.style.height = "100%"
      return
    }

    root.classList.add("journey-armed")
    const steps = stepRefs.current.filter((el): el is HTMLDivElement => el !== null)

    const activateUpTo = (index: number) => {
      if (index <= maxActiveRef.current) return
      maxActiveRef.current = index
      steps.forEach((el, i) => {
        if (i <= index) el.classList.add("is-active")
      })
    }

    // Steps already past the activation line on mount start active.
    steps.forEach((el, i) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.55) {
        activateUpTo(i)
      }
    })

    let observer: IntersectionObserver | null = null
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = steps.indexOf(entry.target as HTMLDivElement)
              if (idx >= 0) activateUpTo(idx)
            }
          }
        },
        { rootMargin: "0px 0px -45% 0px", threshold: 0 }
      )
      steps.forEach((el) => observer?.observe(el))
    } else {
      activateUpTo(steps.length - 1)
    }

    // Gold rail fill: progress of the viewport center through the section.
    let ticking = false
    const updateFill = () => {
      ticking = false
      const rect = root.getBoundingClientRect()
      if (rect.height <= 0) return
      const center = window.innerHeight * 0.5
      const progress = Math.min(1, Math.max(0, (center - rect.top) / rect.height))
      if (fillRef.current) {
        fillRef.current.style.height = `${progress * 100}%`
      }
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateFill)
      }
    }
    updateFill()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)

    return () => {
      observer?.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div ref={rootRef} className="relative pl-6 sm:pl-10">
      <div
        className="absolute left-[7px] top-3 bottom-3 w-[2px] rounded-full bg-hairline overflow-hidden"
        aria-hidden="true"
      >
        <div
          ref={fillRef}
          className="journey-fill w-full bg-gradient-to-b from-gold to-gold-dark"
          style={{ height: "0%" }}
        />
      </div>
      <div className="space-y-6 sm:space-y-8">
        {Children.map(children, (child, i) => (
          <div
            key={i}
            ref={(el) => {
              stepRefs.current[i] = el
            }}
            className="method-step"
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}
