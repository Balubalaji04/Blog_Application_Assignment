import { useMutation, useQueryClient } from '@tanstack/react-query'

import type { CreateBlogInput } from '../types/blog'
import { createBlog } from '../services/api'
import { blogsQueryKey } from './useBlogs'

export function useCreateBlog() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateBlogInput) => createBlog(input),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: blogsQueryKey })
    },
  })
}

