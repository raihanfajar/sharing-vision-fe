'use client'

import PostTabs from '@/src/components/posts/PostTabs'
import { useAllPosts } from '@/src/hooks/usePosts'

export default function PostsPage() {
  const { data: posts = [], isLoading, isError, error } = useAllPosts(100, 0)

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">All Posts</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage your published articles, drafts, and trashed posts.
        </p>
      </div>

      {isError && (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive mb-6">
          {(error as Error)?.message || 'Failed to load posts. Is the backend running?'}
        </div>
      )}

      <PostTabs posts={posts} isLoading={isLoading} />
    </div>
  )
}
