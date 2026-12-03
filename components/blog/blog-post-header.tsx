import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

interface BlogPostHeaderProps {
  post: {
    title: string
    excerpt: string
    category: string
    author: string
    publish_date: string
    read_time: string
  }
}

export function BlogPostHeader({ post }: BlogPostHeaderProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
  }

  return (
    <header className="bg-cream py-16 md:py-24">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-4xl">
        <Badge variant="secondary" className="bg-cream-tint text-orange-dark hover:bg-cream-tint border border-hairline mb-7">
          {post.category}
        </Badge>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-navy mb-7 text-balance leading-[1.1] tracking-tight">{post.title}</h1>

        <p className="text-xl text-body-muted mb-8 leading-relaxed max-w-2xl">{post.excerpt}</p>

        <div className="flex flex-wrap items-center gap-6 text-sm text-body-muted">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gold-dark" />
            {formatDate(post.publish_date)}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gold-dark" />
            {post.read_time}
          </div>
          <div>By {post.author}</div>
        </div>
      </div>
    </header>
  )
}
