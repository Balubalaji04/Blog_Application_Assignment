import { useMemo, useState } from 'react'

import { useCreateBlog } from '../hooks/useCreateBlog'
import type { Blog } from '../types/blog'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'

type FormState = {
  title: string
  category: string
  description: string
  content: string
  coverImage: string
  tags: string
}

const initialState: FormState = {
  title: '',
  category: '',
  description: '',
  content: '',
  coverImage: '',
  tags: '',
}

export function CreateBlogForm({ onCreated }: { onCreated?: (blog: Blog) => void }) {
  const [state, setState] = useState<FormState>(initialState)
  const create = useCreateBlog()

  const canSubmit = useMemo(() => {
    return (
      state.title.trim().length > 0 &&
      state.description.trim().length > 0 &&
      state.content.trim().length > 0 &&
      state.coverImage.trim().length > 0
    )
  }, [state])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit || create.isPending) return

    const created = await create.mutateAsync({
      title: state.title,
      category: state.category,
      description: state.description,
      content: state.content,
      coverImage: state.coverImage,
      date: new Date().toISOString(),
      tags: state.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    })

    setState(initialState)
    onCreated?.(created)
  }

  return (
    <Card className="rounded-2xl border-slate-800/70 bg-slate-900/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-slate-100">Create blog</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Title
            </div>
            <Input
              value={state.title}
              onChange={(e) => setState((s) => ({ ...s, title: e.target.value }))}
              placeholder="The Future of Fintech in 2024"
            />
          </div>

          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Category (comma separated)
            </div>
            <Input
              value={state.category}
              onChange={(e) => setState((s) => ({ ...s, category: e.target.value }))}
              placeholder="FINANCE, TECH"
            />
          </div>

          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Tags (comma separated)
            </div>
            <Input
              value={state.tags}
              onChange={(e) => setState((s) => ({ ...s, tags: e.target.value }))}
              placeholder="fintech, ai, blockchain"
            />
          </div>

          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Short description
            </div>
            <Textarea
              value={state.description}
              onChange={(e) => setState((s) => ({ ...s, description: e.target.value }))}
              placeholder="Exploring how AI and blockchain are reshaping financial services..."
            />
          </div>

          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Cover image URL
            </div>
            <Input
              value={state.coverImage}
              onChange={(e) => setState((s) => ({ ...s, coverImage: e.target.value }))}
              placeholder="https://images.pexels.com/..."
            />
          </div>

          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Content
            </div>
            <Textarea
              className="min-h-[140px]"
              value={state.content}
              onChange={(e) => setState((s) => ({ ...s, content: e.target.value }))}
              placeholder="Write your blog content (plain text)..."
            />
          </div>

          {create.isError ? (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              Failed to create blog: {create.error.message}
            </div>
          ) : null}

          <Button type="submit" disabled={!canSubmit || create.isPending} className="w-full">
            {create.isPending ? 'Creating…' : 'Create blog'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

