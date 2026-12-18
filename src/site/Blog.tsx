import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { posts, readMinutes, type Block, type Post } from '@/posts'
import { profile } from '@/content'
import { blogHref, postHref } from './route'

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
export const postDate = (p: Post) => dateFmt.format(new Date(p.date + 'T00:00:00Z'))

/** Post rows, as on the home page and the blog index. */
export function PostList({ limit }: { limit?: number }) {
  return (
    <ul className="divide-y divide-line">
      {posts.slice(0, limit).map((p) => (
        <li key={p.slug}>
          <a href={postHref(p.slug)} className="group grid gap-1 py-4 first:pt-0 sm:grid-cols-[6.5rem_1fr] sm:gap-5">
            <time dateTime={p.date} className="pt-0.5 font-mono text-[0.72rem] text-fg-3">
              {postDate(p)}
            </time>
            <span>
              <span className="block text-[0.95rem] text-fg transition-transform duration-300 group-hover:translate-x-0.5">
                {p.title}
              </span>
              <span className="mt-1 flex flex-wrap gap-x-3 font-mono text-[0.7rem] text-fg-3">
                <span>{readMinutes(p)} min read</span>
                <span>{p.tags.join(' / ')}</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
}

export function BlogIndex() {
  return (
    <motion.div {...page} className="pt-16">
      <a href="#top" className="eyebrow inline-flex items-center gap-1.5 hover:text-fg">
        <ArrowLeft className="size-3" /> Home
      </a>
      <h1 className="mt-4 font-serif text-5xl italic">
        <span className="text-fg-3">The </span>Blog
      </h1>
      <p className="mt-3 text-[0.95rem] text-fg-2">Notes from building AI agents, voice systems and RAG in production.</p>
      <div className="mt-10">
        <PostList />
      </div>
    </motion.div>
  )
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-[0.97rem] leading-7 text-fg-2">
      {blocks.map((b, i) => {
        if ('h' in b)
          return (
            <h2 key={i} className="pt-4 text-[1.15rem] font-medium text-fg">
              {b.h}
            </h2>
          )
        if ('ul' in b)
          return (
            <ul key={i} className="space-y-2">
              {b.ul.map((li) => (
                <li key={li} className="flex gap-3">
                  <span className="mt-[0.8em] h-px w-3 shrink-0 bg-fg-3" />
                  {li}
                </li>
              ))}
            </ul>
          )
        if ('code' in b)
          return (
            <pre key={i} className="overflow-x-auto rounded-lg bg-panel p-4 font-mono text-[0.8rem] text-fg">
              <code>{b.code}</code>
            </pre>
          )
        if ('quote' in b)
          return (
            <blockquote key={i} className="border-l-2 border-fg pl-4 font-serif text-[1.3rem] leading-8 text-fg italic">
              {b.quote}
            </blockquote>
          )
        return <p key={i}>{b.p}</p>
      })}
    </div>
  )
}

export function PostPage({ slug }: { slug: string }) {
  const i = posts.findIndex((p) => p.slug === slug)
  const post = posts[i]
  if (!post)
    return (
      <div className="pt-16">
        <p className="text-fg-2">That post doesn't exist.</p>
        <a href={blogHref} className="mt-4 inline-block text-fg underline underline-offset-4">
          See all posts
        </a>
      </div>
    )
  const next = posts[(i + 1) % posts.length]
  return (
    <motion.article key={slug} {...page} className="pt-16">
      <a href={blogHref} className="eyebrow inline-flex items-center gap-1.5 hover:text-fg">
        <ArrowLeft className="size-3" /> Blog
      </a>
      <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.05] italic sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-[1rem] text-fg-2">{post.summary}</p>
      <p className="mt-5 flex flex-wrap gap-x-4 border-b border-line pb-6 font-mono text-[0.72rem] text-fg-3">
        <span>{profile.name}</span>
        <time dateTime={post.date}>{postDate(post)}</time>
        <span>{readMinutes(post)} min read</span>
        <span>{post.tags.join(' / ')}</span>
      </p>
      <div className="mt-8">
        <Body blocks={post.body} />
      </div>
      {posts.length > 1 && (
        <a href={postHref(next.slug)} className="group mt-16 block rounded-lg border border-line p-5 transition-colors hover:bg-panel">
          <span className="eyebrow text-[0.66rem]">Read next</span>
          <span className="mt-2 block text-fg transition-transform duration-300 group-hover:translate-x-0.5">{next.title}</span>
        </a>
      )}
    </motion.article>
  )
}
