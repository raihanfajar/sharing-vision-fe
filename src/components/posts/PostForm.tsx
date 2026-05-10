'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { PostRequest, PostStatus } from '@/src/types/post'

interface PostFormProps {
  initialData?: Partial<PostRequest>
  onSubmit: (data: PostRequest, status: PostStatus) => void
  isLoading?: boolean
}

type FormValues = {
  title: string
  content: string
  category: string
}

export default function PostForm({ initialData, onSubmit, isLoading }: PostFormProps) {
  const [pendingStatus, setPendingStatus] = useState<PostStatus | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: initialData?.title ?? '',
      content: initialData?.content ?? '',
      category: initialData?.category ?? '',
    },
  })

  const handleAction = (status: PostStatus) => {
    setPendingStatus(status)
    handleSubmit((values) => {
      onSubmit({ ...values, status }, status)
    })()
  }

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      {/* Title */}
      <div className="space-y-1.5">
        <label htmlFor="title" className="text-sm font-medium text-foreground">
          Title
        </label>
        <Input
          id="title"
          placeholder="Enter article title (min 20 characters)"
          {...register('title', {
            required: 'Title is required',
            minLength: { value: 20, message: 'Title must be at least 20 characters' },
          })}
          className={errors.title ? 'border-destructive focus-visible:ring-destructive' : ''}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* Content */}
      <div className="space-y-1.5">
        <label htmlFor="content" className="text-sm font-medium text-foreground">
          Content
        </label>
        <Textarea
          id="content"
          rows={10}
          placeholder="Write your article content here (min 200 characters)..."
          {...register('content', {
            required: 'Content is required',
            minLength: { value: 200, message: 'Content must be at least 200 characters' },
          })}
          className={`resize-none ${errors.content ? 'border-destructive focus-visible:ring-destructive' : ''}`}
        />
        {errors.content && (
          <p className="text-xs text-destructive">{errors.content.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <label htmlFor="category" className="text-sm font-medium text-foreground">
          Category
        </label>
        <Input
          id="category"
          placeholder="e.g. Technology, Lifestyle, News"
          {...register('category', {
            required: 'Category is required',
            minLength: { value: 3, message: 'Category must be at least 3 characters' },
          })}
          className={errors.category ? 'border-destructive focus-visible:ring-destructive' : ''}
        />
        {errors.category && (
          <p className="text-xs text-destructive">{errors.category.message}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <Button
          type="button"
          onClick={() => handleAction('publish')}
          disabled={isLoading}
          className="min-w-[110px]"
        >
          {isLoading && pendingStatus === 'publish' ? 'Publishing…' : 'Publish'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => handleAction('draft')}
          disabled={isLoading}
          className="min-w-[110px]"
        >
          {isLoading && pendingStatus === 'draft' ? 'Saving…' : 'Save Draft'}
        </Button>
      </div>
    </form>
  )
}
