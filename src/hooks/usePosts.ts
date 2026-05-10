'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from '@/src/lib/api'
import { PostRequest } from '@/src/types/post'

export function useAllPosts(limit: number, offset: number) {
  return useQuery({
    queryKey: ['posts', limit, offset],
    queryFn: () => getAllPosts(limit, offset),
  })
}

export function usePostById(id: number) {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => getPostById(id),
    enabled: !!id,
  })
}

export function useCreatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: PostRequest) => createPost(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['posts'] })
      toast.success('Post created successfully!')
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Failed to create post')
    },
  })
}

export function useUpdatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: PostRequest }) =>
      updatePost(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['posts'] })
      toast.success('Post updated successfully!')
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Failed to update post')
    },
  })
}

export function useDeletePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deletePost(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['posts'] })
      toast.success('Post moved to trash!')
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Failed to delete post')
    },
  })
}
