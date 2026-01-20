export type BlogId = string

export type Blog = {
  id: BlogId
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
  tags?: string[]
}

// Shape coming from JSON Server may vary slightly (string or number id).
export type BlogApi = Omit<Blog, 'id'> & { id: number | string }

export type CreateBlogInput = Omit<Blog, 'id' | 'category'> & {
  category: string[] | string
}

