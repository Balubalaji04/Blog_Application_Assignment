import type { Blog, BlogApi, BlogId, CreateBlogInput } from '../types/blog'

const API_BASE_URL = (import.meta as unknown as { env?: Record<string, string> }).env
  ?.VITE_API_BASE_URL
  ? (import.meta as unknown as { env: Record<string, string> }).env.VITE_API_BASE_URL
  : 'http://127.0.0.1:3001'

function normalizeBlog(blog: BlogApi): Blog {
  return { ...blog, id: String(blog.id) }
}

async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `Request failed: ${res.status}`)
  }

  // json-server returns JSON for our endpoints
  return (await res.json()) as T
}

export async function getBlogs(): Promise<Blog[]> {
  const blogs = await http<BlogApi[]>('/blogs')
  return blogs.map(normalizeBlog)
}

export async function getBlog(id: BlogId): Promise<Blog> {
  const blog = await http<BlogApi>(`/blogs/${encodeURIComponent(id)}`)
  return normalizeBlog(blog)
}

export async function createBlog(input: CreateBlogInput): Promise<Blog> {
  const category = Array.isArray(input.category)
    ? input.category
    : input.category
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean)

  const payload: Omit<Blog, 'id'> = {
    title: input.title.trim(),
    category,
    description: input.description.trim(),
    content: input.content.trim(),
    coverImage: input.coverImage.trim(),
    date: input.date,
    tags: input.tags,
  }

  const created = await http<BlogApi>('/blogs', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  return normalizeBlog(created)
}

export const api = { getBlogs, getBlog, createBlog }

