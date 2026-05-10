'use client'

import { useParams, useRouter } from 'next/navigation'
import { usePostById } from '@/src/hooks/usePosts'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowLeft } from 'lucide-react'

export default function PreviewDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = Number(params.id)

  const { data: post, isLoading, isError } = usePostById(id)

  const formattedDate = post
    ? new Date(post.created_date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  if (isLoading) {
    return (
      <div className="p-8 max-w-3xl">
        <Skeleton className="h-5 w-24 mb-8" />
        <Skeleton className="h-10 w-full mb-4" />
        <Skeleton className="h-10 w-3/4 mb-6" />
        <div className="flex gap-3 mb-6">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-32" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    )
  }

  if (isError || !post) {
    return (
      <div className="p-8">
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive mb-4">
          Article not found or could not be loaded.
        </div>
        <Button variant="ghost" onClick={() => router.push('/preview')}>
          <ArrowLeft size={16} className="mr-1" /> Back to Preview
        </Button>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-3xl">
      {/* Back button */}
      <button
        onClick={() => router.push('/preview')}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft size={15} /> Back to Preview
      </button>

      {/* Article */}
      <article>
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant="secondary">{post.category}</Badge>
          <span className="text-sm text-muted-foreground">{formattedDate}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-foreground leading-tight mb-8">
          {post.title}
        </h1>

        {/* Divider */}
        <div className="border-t border-border mb-8" />

        {/* Content */}
        <div className="prose prose-neutral max-w-none text-foreground/90 leading-relaxed whitespace-pre-wrap text-base">
          {post.content}
        </div>
      </article>
    </div>
  )
}
