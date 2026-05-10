import { Post, PostRequest, ApiResponse } from '@/src/types/post'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

async function handleResponse<T>(res: Response): Promise<T> {
  const json: ApiResponse<T> = await res.json()
  if (json.status !== 'success') {
    throw new Error(json.message || 'An error occurred')
  }
  return json.data as T
}

export async function getAllPosts(limit: number, offset: number): Promise<Post[]> {
  const res = await fetch(`${BASE_URL}/article/list/${limit}/${offset}`)
  return handleResponse<Post[]>(res)
}

export async function getPostById(id: number): Promise<Post> {
  const res = await fetch(`${BASE_URL}/article/${id}`)
  return handleResponse<Post>(res)
}

export async function createPost(data: PostRequest): Promise<void> {
  const res = await fetch(`${BASE_URL}/article/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  await handleResponse<null>(res)
}

export async function updatePost(id: number, data: PostRequest): Promise<void> {
  const res = await fetch(`${BASE_URL}/article/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  await handleResponse<null>(res)
}

export async function deletePost(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/article/${id}`, {
    method: 'DELETE',
  })
  await handleResponse<null>(res)
}
