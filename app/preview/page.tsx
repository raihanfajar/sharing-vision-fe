'use client'

import { useState } from 'react'
import { useAllPosts } from '@/src/hooks/usePosts'
import ArticleCard from '@/src/components/preview/ArticleCard'
import Pagination from '@/src/components/preview/Pagination'
import { Skeleton } from '@/components/ui/skeleton'

const PAGE_SIZE = 9

export default function PreviewPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const { data: allPosts = [], isLoading, isError, error } = useAllPosts(100, 0)

  const published = allPosts.filter((p) => p.status === 'publish')
  const totalPages = Math.ceil(published.length / PAGE_SIZE)
  const paginatedPosts = published.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Preview</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Browse all published articles.
          {!isLoading && (
            <span className="ml-1 font-medium text-foreground">{published.length} articles</span>
          )}
        </p>
      </div>

      {isError && (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive mb-6">
          {(error as Error)?.message || 'Failed to load articles.'}
        </div>
      )}

      {/* Articles Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="flex justify-between">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-28" />
              </div>
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : paginatedPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-3 text-2xl">
            📄
          </div>
          <p className="text-sm font-medium">No published articles yet</p>
          <p className="text-xs mt-1">Start by publishing an article from All Posts.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {paginatedPosts.map((post) => (
              <ArticleCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  )
}
