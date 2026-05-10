'use client'

import { useRouter } from 'next/navigation'
import { useCreatePost } from '@/src/hooks/usePosts'
import PostForm from '@/src/components/posts/PostForm'
import { PostRequest, PostStatus } from '@/src/types/post'
import { ArrowLeft } from 'lucide-react'

export default function AddPostPage() {
  const router = useRouter()
  const { mutate: createPost, isPending } = useCreatePost()

  const handleSubmit = (data: PostRequest, status: PostStatus) => {
    createPost(
      { ...data, status },
      { onSuccess: () => router.push('/posts') }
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
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Add New Post</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Write and publish a new article, or save it as a draft.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <PostForm onSubmit={handleSubmit} isLoading={isPending} />
      </div>
    </div>
  )
}
