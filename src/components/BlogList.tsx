import { Skeleton } from './ui/skeleton'
import { BlogCard } from './BlogCard'
import { useBlogs } from '../hooks/useBlogs'
import type { BlogId } from '../types/blog'

export function BlogList({
  selectedId,
  onSelect,
}: {
  selectedId: BlogId | null
  onSelect: (id: BlogId) => void
}) {
  const { data, isLoading, isError, error, refetch } = useBlogs()

  if (isLoading) {
    return (
      <div className="flex gap-3 overflow-x-auto pb-2 md:block md:space-y-3 md:overflow-visible md:pb-0">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="min-w-[280px] rounded-2xl border border-slate-800/70 bg-slate-900/50 p-4 shadow-[0_10px_30px_rgba(0,0,0,.35)] md:min-w-0"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-3 w-16" />
            </div>
            <Skeleton className="mt-3 h-5 w-4/5" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-3/5" />
          </div>
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-slate-800/70 bg-slate-900/50 p-4">
        <div className="text-sm font-semibold text-slate-100">Failed to load blogs</div>
        <div className="mt-1 text-sm text-slate-400">{error.message}</div>
        <button
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          onClick={() => refetch()}
        >
          Try again
        </button>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800/70 bg-slate-900/50 p-4 text-sm text-slate-400">
        No blogs yet. Create one to get started.
      </div>
    )
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 md:block md:space-y-3 md:overflow-visible md:pb-0">
      {data.map((b) => (
        <BlogCard key={b.id} blog={b} selected={b.id === selectedId} onClick={() => onSelect(b.id)} />
      ))}
    </div>
  )
}

