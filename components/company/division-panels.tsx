"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

// useLayoutEffect on the client (so the pending state lands before paint),
// plain useEffect during SSR to avoid the React warning. Either way the
// pending state is only ever applied after mount — with JS disabled or
// before hydration, the panels render fully visible in their resting
// layout, exactly like the site's Reveal component.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

// The two divisions of Ideal Clarity Solutions LLC, side by side.
// Each panel opens with a photo band that washes into the panel body.
// Hover lift, accent glow, and the sliding arrow are CSS only.
//
// Entrance: each panel sits in a plain wrapper div, and the scroll-
// triggered "bubble up" (see .bubble-* in globals.css) transforms the
// WRAPPER, never the panel — so the panel's own hover lift is never in
// conflict with the entrance, during or after it.
export function DivisionPanels() {
  const gridRef = useRef<HTMLDivElement>(null)

  useIsoLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const wrappers = Array.from(grid.querySelectorAll<HTMLElement>("[data-bubble]"))
    if (wrappers.length === 0) return
    wrappers.forEach((w) => w.classList.add("bubble-pending"))

    const show = () => wrappers.forEach((w) => w.classList.add("bubble-shown"))

    if (!("IntersectionObserver" in window)) {
      show()
      return
    }

    // Generous bottom rootMargin: the rise starts while the panels are
    // still approaching the viewport, so it is already playing as the
    // visitor finishes the hero's serve line just above.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show()
            observer.disconnect()
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px 30% 0px" }
    )
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={gridRef} className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
      {/* Ideal Clarity — coaching */}
      <div data-bubble>
      <div className="group relative h-full overflow-hidden rounded-[2rem] bg-cream border border-hairline transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(202,108,18,0.45)]">
        <div
          className="absolute -top-24 -right-24 w-[340px] h-[340px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(217,178,95,0.30), transparent 65%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-24 w-[340px] h-[340px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(242,140,40,0.14), transparent 65%)" }}
          aria-hidden="true"
        />
        <div className="relative h-52 sm:h-56">
          <Image
            src="/images/workshop.jpg"
            alt="Chi Chi Jones presenting to a room of business owners"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 560px, 100vw"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#f7f3ea]"
            aria-hidden="true"
          />
        </div>
        <div className="relative p-10 sm:p-12 pt-8">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-4">
            Coaching
          </p>
          <h2 className="font-serif text-4xl sm:text-[2.6rem] font-bold text-navy tracking-tight leading-[1.08] mb-5">
            Ideal Clarity
          </h2>
          <p className="text-lg text-body-muted leading-relaxed mb-10 max-w-md">
            Coaching for high achievers who are done postponing. We take a business, a book, a podcast, a nonprofit,
            or the idea you can&apos;t shake from someday to launched.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-orange-dark text-white font-semibold px-8 py-4 transition-colors"
          >
            Visit Ideal Clarity
            <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
      </div>

      {/* OpsUnlock — operations automation */}
      <div data-bubble className="bubble-delay">
      <div className="group relative h-full overflow-hidden rounded-[2rem] bg-navy-deep border border-navy transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-22px_rgba(56,189,248,0.50)]">
        <div
          className="absolute -top-24 -right-24 w-[340px] h-[340px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.22), transparent 65%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-24 w-[340px] h-[340px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(45,212,191,0.12), transparent 65%)" }}
          aria-hidden="true"
        />
        <div className="relative h-52 sm:h-56">
          <Image
            src="/images/taking-action.jpg"
            alt="A business owner checking his phone in a modern office"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 560px, 100vw"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#07182b]"
            aria-hidden="true"
          />
        </div>
        <div className="relative p-10 sm:p-12 pt-8">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#38bdf8] mb-4">
            Operations Automation
          </p>
          <h2 className="font-serif text-4xl sm:text-[2.6rem] font-bold text-white tracking-tight leading-[1.08] mb-5">
            OpsUnlock
          </h2>
          <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-md">
            OpsUnlock studies how work flows through a business, finds where it snags, and automates the repetitive
            handoffs, follow-ups, and admin in between, so small teams get their time back.
          </p>
          <a
            href="https://opsunlock.com"
            className="inline-flex items-center gap-2 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-semibold px-8 py-4 transition-colors"
          >
            Visit OpsUnlock
            <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1.5" />
          </a>
        </div>
      </div>
      </div>
    </div>
  )
}
