'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import PostTable from './PostTable'
import { Post, PostStatus } from '@/src/types/post'

interface PostTabsProps {
  posts: Post[]
  isLoading: boolean
}

const TABS: { label: string; value: PostStatus }[] = [
  { label: 'Published', value: 'publish' },
  { label: 'Drafts', value: 'draft' },
  { label: 'Trashed', value: 'thrash' },
]

export default function PostTabs({ posts, isLoading }: PostTabsProps) {
  return (
    <Tabs defaultValue="publish" className="w-full">
      <TabsList className="mb-4">
        {TABS.map(({ label, value }) => (
          <TabsTrigger key={value} value={value}>
            {label}
            <span className="ml-1.5 text-xs opacity-60">
              ({posts.filter((p) => p.status === value).length})
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {TABS.map(({ value }) => (
        <TabsContent key={value} value={value} className="mt-0">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <PostTable
              posts={posts.filter((p) => p.status === value)}
              isLoading={isLoading}
            />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
