import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import type { BlogPost } from "@/app/actions/blog"

interface BlogGridProps {
  posts: BlogPost[]
}

export function BlogGrid({ posts }: BlogGridProps) {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-body-muted text-lg">No blog posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                <Card className="h-full rounded-3xl border border-hairline bg-white shadow-[0_1px_3px_rgba(16,40,68,0.05)] hover:shadow-[0_10px_36px_rgba(16,40,68,0.08)] hover:border-gold-dark/40 transition-all duration-300">
                  <CardContent className="p-7 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary" className="bg-cream-tint text-orange-dark hover:bg-cream-tint border border-hairline">
                        {post.category}
                      </Badge>
                      <span className="text-sm text-body-muted flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.read_time}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-bold text-navy mb-3 group-hover:text-orange-dark transition-colors text-balance leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-body-muted mb-5 leading-relaxed flex-grow">{post.excerpt}</p>

                    <div className="flex items-center justify-between pt-5 border-t border-hairline">
                      <div className="flex items-center gap-2 text-sm text-body-muted">
                        <Calendar className="w-4 h-4" />
                        {new Date(post.created_at).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                      <ArrowRight className="w-5 h-5 text-orange-dark group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
