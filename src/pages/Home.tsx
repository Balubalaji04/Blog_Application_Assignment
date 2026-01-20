import { useEffect, useState } from 'react'

import { BlogDetails } from '../components/BlogDetails'
import { BlogList } from '../components/BlogList'
import { CreateBlogForm } from '../components/CreateBlogForm'
import { useBlogs } from '../hooks/useBlogs'
import type { BlogId } from '../types/blog'

export function Home() {
  const [selectedId, setSelectedId] = useState<BlogId | null>(null)
  const { data } = useBlogs()

  // Default select the first blog after initial load.
  useEffect(() => {
    if (selectedId != null) return
    const first = data?.[0]
    if (first) setSelectedId(first.id)
  }, [data, selectedId])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900/30">
      <header className="sticky top-0 z-20 border-b border-slate-800/70 bg-slate-950/70 backdrop-blur supports-[backdrop-filter]:bg-slate-950/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <div className="relative">
            <div className="absolute -inset-x-2 -top-2 -bottom-2 -z-10 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-emerald-500/10 blur-xl" />
            <div className="text-xl font-semibold tracking-tight text-slate-100">CA Monk Blog</div>
            <div className="mt-1 text-sm text-slate-400">
              Stay updated with the latest trends in finance, accounting, and career growth
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[400px_1fr]">
        <aside className="space-y-4 md:sticky md:top-[92px] md:self-start">
          <CreateBlogForm onCreated={(b) => setSelectedId(b.id)} />
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-semibold tracking-tight text-slate-100">Latest Articles</div>
              <div className="text-xs text-slate-500">Select to preview</div>
            </div>
            <BlogList selectedId={selectedId} onSelect={setSelectedId} />
          </div>
        </aside>

        <section className="relative md:pl-6 md:border-l md:border-slate-800/70">
          <BlogDetails id={selectedId} />
        </section>
      </main>
    </div>
  )
}

