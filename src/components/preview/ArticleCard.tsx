'use client'

import Link from 'next/link'
import { Post } from '@/src/types/post'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

interface ArticleCardProps {
  post: Post
}

export default function ArticleCard({ post }: ArticleCardProps) {
  const formattedDate = new Date(post.created_date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const excerpt =
    post.content.length > 160 ? post.content.slice(0, 160) + '…' : post.content

  return (
    <Link
      href={`/preview/${post.id}`}
      className="group block rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <Badge variant="secondary" className="text-xs shrink-0">
          {post.category}
        </Badge>
        <span className="text-xs text-muted-foreground shrink-0">{formattedDate}</span>
      </div>

      <h2 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
        {post.title}
      </h2>

      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{excerpt}</p>

      <div className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
        Read article <ArrowRight size={12} />
      </div>
    </Link>
  )
}
