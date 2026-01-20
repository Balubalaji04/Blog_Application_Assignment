import { useQuery } from '@tanstack/react-query'

import type { BlogId } from '../types/blog'
import { getBlog } from '../services/api'

export const blogQueryKey = (id: BlogId) => ['blogs', id] as const

export function useBlog(id: BlogId | null) {
  return useQuery({
    queryKey: id == null ? ['blogs', 'none'] : blogQueryKey(id),
    queryFn: () => {
      if (id == null) throw new Error('Missing blog id')
      return getBlog(id)
    },
    enabled: id != null,
  })
}

