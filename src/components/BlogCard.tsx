import { Card, CardDescription, CardHeader, CardTitle } from './ui/card'
import { cn } from '../lib/utils'
import type { Blog } from '../types/blog'

function formatDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: '2-digit' }).format(
    d,
  )
}

export function BlogCard({
  blog,
  selected,
  onClick,
}: {
  blog: Blog
  selected?: boolean
  onClick?: () => void
}) {
  const category = blog.category?.[0] ?? 'Uncategorized'

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick?.()
      }}
      className={cn(
        'group relative min-w-[280px] select-none rounded-2xl p-[1px] outline-none transition-transform duration-200 ease-out md:min-w-0',
        selected
          ? 'bg-gradient-to-r from-indigo-500/80 via-violet-500/80 to-emerald-500/80 scale-[1.01]'
          : 'bg-slate-800/60 hover:bg-slate-700/70',
        'focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
      )}
    >
      <Card
        className={cn(
          'relative overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-900/50 shadow-[0_10px_30px_rgba(0,0,0,.35)] transition-all duration-200',
          'group-hover:-translate-y-[1px] group-hover:bg-slate-900/70 group-hover:shadow-[0_16px_40px_rgba(0,0,0,.45)]',
          selected && 'border-transparent',
        )}
      >
        <div
          className={cn(
            'pointer-events-none absolute left-0 top-0 h-full w-1 bg-transparent transition-colors',
            selected ? 'bg-gradient-to-b from-indigo-400 via-violet-400 to-emerald-400' : 'group-hover:bg-indigo-500/70',
          )}
        />
        <CardHeader className="space-y-2 p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-full border border-slate-800/70 bg-slate-950/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200">
              {category}
            </span>
            <span className="text-xs text-slate-400">{formatDate(blog.date)}</span>
          </div>
          <CardTitle className="line-clamp-2 text-base leading-snug tracking-tight text-slate-100">
            {blog.title}
          </CardTitle>
          <CardDescription className="line-clamp-2 text-sm leading-relaxed text-slate-400">
            {blog.description}
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}

