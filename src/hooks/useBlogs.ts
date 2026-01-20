import { useQuery } from '@tanstack/react-query'

import { getBlogs } from '../services/api'

export const blogsQueryKey = ['blogs'] as const

export function useBlogs() {
  return useQuery({
    queryKey: blogsQueryKey,
    queryFn: getBlogs,
  })
}

