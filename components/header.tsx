"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { createPortal } from "react-dom"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/programs", label: "Programs" },
  { href: "/blog", label: "The Clarity Guide" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const pathname = usePathname()
  const isCompany = pathname === "/company"
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset"
    return () => { document.body.style.overflow = "unset" }
  }, [open])

  const mobileMenu = (
    <>
      {/* Full-page backdrop — rendered at body level */}
      <div
        className="fixed inset-0 bg-navy/50 backdrop-blur-sm z-[9998]"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer — solid white, full height, rendered at body level */}
      <div className="fixed top-0 right-0 bottom-0 w-[320px] sm:w-[380px] bg-white z-[9999] flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <span className="font-serif font-bold text-xl text-navy">Menu</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(false)}
            className="text-foreground hover:bg-muted"
          >
            <X className="h-6 w-6" />
            <span className="sr-only">Close menu</span>
          </Button>
        </div>

        <nav className="flex flex-col gap-1 mt-4 px-4 flex-1 overflow-y-auto">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-base font-semibold text-foreground hover:text-primary transition-colors py-3 px-3 rounded-lg hover:bg-muted/60"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>

        {!isCompany && (
        <div className="p-6 border-t border-border">
          <p className="text-sm text-muted-foreground mb-3">Complimentary · 45 minutes · No pitch, no pressure</p>
          <Button asChild size="lg" className="rounded-full w-full font-bold h-auto py-4 text-base whitespace-normal text-center leading-snug">
            <Link
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              {CTA_LABEL}
            </Link>
          </Button>
        </div>
        )}
      </div>
    </>
  )

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white backdrop-blur border-b border-hairline shadow-[0_1px_0_rgba(16,40,68,0.04)]">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/images/logo.png"
                alt="Ideal Clarity"
                width={280}
                height={80}
                className="h-14 w-auto"
                priority
              />
            </Link>
            {isCompany && (
              <span className="flex items-center gap-3 sm:gap-4 mr-auto ml-2 sm:ml-4">
                <span className="h-8 w-px bg-hairline" aria-hidden="true" />
                <span className="font-serif font-bold text-navy leading-tight text-[15px] sm:text-lg">
                  Ideal Clarity Solutions <span className="whitespace-nowrap">LLC</span>
                </span>
              </span>
            )}

            <nav className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-foreground/80 hover:text-primary transition-colors font-medium text-[15px]"
                >
                  {label}
                </Link>
              ))}
              {!isCompany && (
              <Button asChild className="rounded-full bg-primary hover:bg-orange-dark text-white font-semibold shadow-none transition-all h-auto py-3 px-6 text-sm whitespace-normal text-center leading-snug max-w-[290px]">
                <Link href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  {CTA_LABEL}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </Button>
              )}
            </nav>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-foreground"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </header>

      {/* Portal renders the drawer OUTSIDE the header, directly on body */}
      {mounted && open && createPortal(mobileMenu, document.body)}
    </>
  )
}
