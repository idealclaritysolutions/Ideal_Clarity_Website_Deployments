import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import { blogPosts } from "@/lib/blog-data"

interface BlogRelatedPostsProps {
  currentSlug: string
  currentCategory: string
}

export function BlogRelatedPosts({ currentSlug, currentCategory }: BlogRelatedPostsProps) {
  const relatedPosts = blogPosts
    .filter((post) => post.slug !== currentSlug && post.category === currentCategory)
    .slice(0, 3)

  if (relatedPosts.length === 0) return null

  return (
    <section className="py-20 bg-mist">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-12 text-center tracking-tight">Continue Reading</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {relatedPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <Card className="h-full rounded-3xl border border-hairline bg-white shadow-[0_1px_3px_rgba(16,40,68,0.05)] hover:shadow-[0_10px_36px_rgba(16,40,68,0.08)] hover:border-gold-dark/40 transition-all duration-300">
                <CardContent className="p-7">
                  <Badge variant="secondary" className="bg-cream-tint text-orange-dark hover:bg-cream-tint border border-hairline mb-4">
                    {post.category}
                  </Badge>
                  <h3 className="font-serif text-xl font-bold text-navy mb-3 group-hover:text-orange-dark transition-colors text-balance leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-body-muted mb-5 text-sm line-clamp-3 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-orange-dark font-medium text-sm">
                    Read more
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
