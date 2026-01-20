import { useBlog } from '../hooks/useBlog'
import type { BlogId } from '../types/blog'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Skeleton } from './ui/skeleton'

function formatDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: '2-digit' }).format(
    d,
  )
}

export function BlogDetails({ id }: { id: BlogId | null }) {
  const { data, isLoading, isError, error } = useBlog(id)

  if (id == null) {
    return (
      <Card className="rounded-2xl border-slate-800/70 bg-slate-900/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-slate-100">Select a blog</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-400">
          Pick an article from the left panel to see details here.
        </CardContent>
      </Card>
    )
  }

  if (isLoading) {
    return (
      <Card className="rounded-2xl border-slate-800/70 bg-slate-900/50">
        <div className="overflow-hidden rounded-2xl border-b border-slate-800/70 p-4">
          <Skeleton className="h-56 w-full rounded-xl" />
        </div>
        <div className="p-6">
          <Skeleton className="h-8 w-3/5" />
          <Skeleton className="mt-3 h-4 w-2/5" />
          <Skeleton className="mt-6 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-11/12" />
          <Skeleton className="mt-2 h-4 w-4/5" />
          <Skeleton className="mt-8 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-10/12" />
        </div>
      </Card>
    )
  }

  if (isError) {
    return (
      <Card className="rounded-2xl border-slate-800/70 bg-slate-900/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-slate-100">Failed to load blog</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-400">{error.message}</CardContent>
      </Card>
    )
  }

  if (!data) return null

  const categories = data.category?.length ? data.category.join(' • ') : 'Uncategorized'

  return (
    <Card className="overflow-hidden rounded-2xl border-slate-800/70 bg-slate-900/50">
      <div className="p-4">
        <div className="group overflow-hidden rounded-xl border border-slate-800/70 bg-slate-950/30 shadow-[0_16px_50px_rgba(0,0,0,.5)]">
          <img
            src={data.coverImage}
            alt={data.title}
            className="h-64 w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
      </div>
      <div className="p-6 pt-2">
        <div className="inline-flex items-center rounded-full border border-slate-800/70 bg-slate-950/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200">
          {categories}
        </div>
        <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-100">
          {data.title}
        </h2>
        <div className="mt-3 text-sm text-slate-400">
          {data.category?.[0] ?? 'Uncategorized'} <span className="mx-2 text-slate-600">•</span>{' '}
          {formatDate(data.date)}
        </div>

        <p className="mt-6 text-base leading-relaxed text-slate-200/90">{data.description}</p>

        <div className="mt-8 max-w-2xl space-y-4">
          {data.content.split('\n\n').map((p, idx) => (
            <p key={idx} className="text-sm leading-7 text-slate-200/85">
              {p}
            </p>
          ))}
        </div>

        {data.tags && data.tags.length > 0 ? (
          <div className="mt-10 max-w-2xl border-t border-slate-800/70 pt-6">
            <div className="text-sm font-semibold tracking-tight text-slate-100">Tags</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {data.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-800/70 bg-slate-950/40 px-3 py-1 text-xs text-slate-400 transition-colors hover:text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </Card>
  )
}

