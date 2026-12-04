"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail, MessageCircle, Linkedin, Instagram, ArrowRight } from "lucide-react"
import { CALENDLY_URL, CTA_LABEL } from "@/lib/cta"

const LINKEDIN_URL =
  "https://www.linkedin.com/in/chidinma-cynthia-jones-csm-psm-bb78aa15a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"

const LINKEDIN_URL_PARENT = "https://www.linkedin.com/in/chidinma-cynthia-jones-csm-psm-bb78aa15a"

export function Footer() {
  const pathname = usePathname()

  // The /company page is the parent company's page, so it gets the parent
  // footer. Every other page keeps the coaching footer exactly as before.
  if (pathname === "/company") {
    return <ParentFooter />
  }

  return (
    <footer className="bg-accent text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="inline-block mb-5">
            <span className="font-serif text-3xl font-bold tracking-tight text-white">
              Ideal <span className="text-gold">Clarity</span>
            </span>
          </Link>

          <p className="font-serif text-xl sm:text-2xl font-bold text-white mb-3 text-balance">
            The life you keep imagining begins with one honest move.
          </p>
          <p className="text-white/70 max-w-xl leading-relaxed mb-8">
            A complimentary 45-minute conversation about the idea you keep postponing — a business, a book, a
            podcast, a nonprofit, or the idea you can&apos;t shake.
          </p>

          <Link
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-orange-dark text-white font-semibold px-8 py-4 transition-all mb-12"
          >
            {CTA_LABEL}
            <ArrowRight className="w-5 h-5" />
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-white/80 mb-6">
            <Link
              href="mailto:idealclaritysolutions@gmail.com"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              Send an email
            </Link>
            <span className="hidden sm:inline text-white/30">|</span>
            <Link
              href="https://instagram.com/idealclarity"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Instagram
            </Link>
            <span className="hidden sm:inline text-white/30">|</span>
            <Link
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              Connect on LinkedIn
            </Link>
            <span className="hidden sm:inline text-white/30">|</span>
            <Link
              href="https://wa.me/14796575461"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Text on WhatsApp
            </Link>
            <span className="hidden sm:inline text-white/30">|</span>
            <Link href="/company" className="hover:text-primary transition-colors">
              Our Company
            </Link>
            <span className="hidden sm:inline text-white/30">|</span>
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </div>

          <p className="text-white/60 text-sm mb-3">
            © {new Date().getFullYear()} Ideal Clarity Solutions LLC. All rights reserved.
          </p>
          <p className="text-white/45 text-xs max-w-2xl leading-relaxed">
            Coaching and advisory services do not guarantee business, income, career, or any specific outcome.
          </p>
        </div>
      </div>
    </footer>
  )
}

function ParentFooter() {
  return (
    <footer className="bg-accent text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center">
          <span className="font-serif text-3xl font-bold tracking-tight text-white mb-5">
            Ideal Clarity Solutions LLC
          </span>

          <p className="text-white/70 max-w-xl leading-relaxed mb-10">
            The parent company of Ideal Clarity and OpsUnlock.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-white/80 mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              Ideal Clarity
            </Link>
            <span className="hidden sm:inline text-white/30">|</span>
            <a href="https://opsunlock.com" className="hover:text-primary transition-colors">
              OpsUnlock
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <Link href="/company" className="hover:text-primary transition-colors">
              Our Company
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-white/80 mb-6">
            <Link
              href="mailto:idealclaritysolutions@gmail.com"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              Send an email
            </Link>
            <span className="hidden sm:inline text-white/30">|</span>
            <Link
              href={LINKEDIN_URL_PARENT}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              Connect on LinkedIn
            </Link>
            <span className="hidden sm:inline text-white/30">|</span>
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </div>

          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Ideal Clarity Solutions LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
