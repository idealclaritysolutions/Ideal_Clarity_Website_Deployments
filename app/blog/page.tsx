import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogHero } from "@/components/blog/blog-hero"
import { BlogGrid } from "@/components/blog/blog-grid"
import { BlogNewsletter } from "@/components/blog/blog-newsletter"
import { FloatingCTA } from "@/components/floating-cta"
import { BlogClosingCTA } from "@/components/blog/blog-closing-cta"
import { getAllBlogPosts } from "@/app/actions/blog"

export const metadata: Metadata = {
  title: "The Clarity Guide | Career Insights & Thought Leadership - Ideal Clarity",
  description:
    "Practical strategies for high achievers who know what to do — but can't seem to make themselves do it. The Readiness Lie, the 90% Problem, and what actually gets you moving.",
  keywords: [
    "career clarity",
    "career transitions",
    "professional development",
    "decision making",
    "career coaching",
    "leadership development",
  ],
  openGraph: {
    title: "The Clarity Guide - Ideal Clarity",
    description: "Practical strategies for high achievers who know what to do — but can't seem to make themselves do it.",
    type: "website",
  },
}

export const dynamic = "force-dynamic"

export default async function BlogPage() {
  const posts = await getAllBlogPosts()

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <BlogHero />
        <BlogGrid posts={posts} />
        <BlogNewsletter />
        <BlogClosingCTA />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
