import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Linkedin } from "lucide-react"

interface BlogAuthorProps {
  author: {
    name: string
    role: string
  }
}

export function BlogAuthor({ author }: BlogAuthorProps) {
  return (
    <Card className="p-8 my-12 bg-mist border border-hairline rounded-3xl shadow-none">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <Image
          src="/images/portrait.jpg"
          alt={author.name}
          width={120}
          height={120}
          className="rounded-full object-cover w-24 h-24 sm:w-32 sm:h-32 ring-1 ring-gold"
        />
        <div className="flex-1">
          <h3 className="font-serif text-2xl font-bold text-navy mb-2">About Chi-Chi</h3>
          <p className="text-body-muted mb-4">{author.role}</p>
          <p className="text-body leading-relaxed mb-4">
            Chi-Chi helps professionals navigate career crossroads with clarity and confidence, through personalized,
            adaptive clarity sessions that turn reflection into forward movement.
          </p>
          <p className="text-body leading-relaxed mb-4">
            Every month, she takes a limited number of one-on-one clients to keep conversations deep and intentional.
          </p>
          <p className="text-body leading-relaxed mb-6">
            If you&apos;re tired of overthinking and ready to supercharge your career, hit the &quot;Get Clarity Now&quot; button to
            book a session.
          </p>
          <Button asChild variant="outline" className="gap-2 bg-transparent text-navy border-hairline hover:bg-cream hover:text-navy">
            <Link
              href="https://www.linkedin.com/in/chidinma-cynthia-jones-csm-psm-bb78aa15a"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-4 h-4" />
              Connect on LinkedIn
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  )
}
