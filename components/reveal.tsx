"use client"

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react"

// useLayoutEffect on the client (so the pending state lands before paint),
// plain useEffect during SSR to avoid the React warning. Either way the
// pending state is only ever applied after mount — with JS disabled or
// before hydration, children render fully visible.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    el.classList.add("reveal-pending")

    if (!("IntersectionObserver" in window)) {
      el.classList.add("reveal-shown")
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("reveal-shown")
            observer.disconnect()
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
