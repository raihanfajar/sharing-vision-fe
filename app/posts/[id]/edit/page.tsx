'use client'

import { useParams, useRouter } from 'next/navigation'
import { usePostById, useUpdatePost } from '@/src/hooks/usePosts'
import PostForm from '@/src/components/posts/PostForm'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { PostRequest, PostStatus } from '@/src/types/post'
import { ArrowLeft } from 'lucide-react'

export default function EditPostPage() {
  const params = useParams()
  const router = useRouter()
  const id = Number(params.id)

  const { data: post, isLoading, isError } = usePostById(id)
  const { mutate: updatePost, isPending } = useUpdatePost()

  const handleSubmit = (data: PostRequest, status: PostStatus) => {
    updatePost(
      { id, data: { ...data, status } },
      { onSuccess: () => router.push('/posts') }
    )
  }

  if (isLoading) {
    return (
      <div className="p-8 max-w-2xl">
        <Skeleton className="h-8 w-48 mb-8" />
        <div className="space-y-6">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-10 w-full" />
          <div className="flex gap-3">
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-10 w-28" />
          </div>
        </div>
      </div>
    )
  }

  if (isError || !post) {
    return (
      <div className="p-8">
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Failed to load post. It may not exist.
        </div>
        <Button variant="ghost" className="mt-4" onClick={() => router.push('/posts')}>
          <ArrowLeft size={16} className="mr-1" /> Back to Posts
        </Button>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-2xl">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => router.push('/posts')}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft size={15} /> Back to Posts
        </button>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Edit Post</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Update your article and choose to publish or save as draft.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <PostForm
          initialData={{
            title: post.title,
            content: post.content,
            category: post.category,
          }}
          onSubmit={handleSubmit}
          isLoading={isPending}
        />
      </div>
    </div>
  )
}
