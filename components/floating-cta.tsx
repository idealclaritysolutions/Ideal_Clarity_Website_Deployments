"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isFooterVisible, setIsFooterVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }

      const footer = document.querySelector("footer")
      if (footer) {
        const footerRect = footer.getBoundingClientRect()
        const windowHeight = window.innerHeight
        if (footerRect.top < windowHeight) {
          setIsFooterVisible(true)
        } else {
          setIsFooterVisible(false)
        }
      }
    }

    window.addEventListener("scroll", toggleVisibility)

    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  if (!isVisible || isFooterVisible) {
    return null
  }

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[calc(100vw-3rem)]">
      <div className="rounded-3xl bg-white shadow-[0_8px_30px_rgba(16,40,68,0.10)] p-5 sm:p-6 border border-hairline">
        <p className="font-serif font-bold text-base sm:text-lg leading-snug mb-1 text-navy">Ready to stop postponing it?</p>
        <p className="text-body-muted text-sm mb-4">Complimentary · 45 minutes</p>
        <Button
          asChild
          size="lg"
          className="rounded-full transition-all duration-300 bg-primary hover:bg-orange-dark text-white border-0 px-6 py-5 h-auto text-sm sm:text-base font-semibold whitespace-normal text-center leading-snug w-full"
        >
          <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            <span>{CTA_LABEL}</span>
            <ArrowRight className="h-5 w-5 ml-2 shrink-0" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
