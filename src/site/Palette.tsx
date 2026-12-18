import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa6'
import { ArrowUpRight, BookOpen, Briefcase, GraduationCap, Newspaper, Copy, FileText, FolderGit2, Home, Images, Layers, Mail, Moon, Phone, Search, Sparkles } from 'lucide-react'
import { profile, projects } from '@/content'
import { posts } from '@/posts'
import { blogHref, postHref } from './route'
import { cn } from '@/lib/utils'
import { openProject } from './Projects'
import { toggleTheme } from './theme'

type Item = {
  id: string
  group: string
  label: string
  hint?: string
  icon: ReactNode
  external?: boolean
  keywords?: string
  run: () => void
}

const scrollTo = (id: string) => {
  // On a blog page the sections aren't there yet: go home and let the app land on the section.
  if (window.location.hash.startsWith('#/')) {
    window.location.hash = id
    return
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (id === 'top') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  else document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}
const go = (href: string) => window.open(href, '_blank', 'noopener,noreferrer')

function buildItems(): Item[] {
  return [
    { id: 'n-home', group: 'Navigation', label: 'Home', hint: 'Back to the top', icon: <Home className="size-4" />, run: () => scrollTo('top') },
    { id: 'n-activity', group: 'Navigation', label: 'GitHub activity', hint: 'A year of commits', icon: <Sparkles className="size-4" />, run: () => scrollTo('activity') },
    { id: 'n-work', group: 'Navigation', label: 'Projects', hint: 'Selected work', icon: <FolderGit2 className="size-4" />, run: () => scrollTo('work') },
    { id: 'n-screens', group: 'Navigation', label: 'Screens', hint: 'Screenshots from projects', icon: <Images className="size-4" />, run: () => scrollTo('screens') },
    { id: 'n-exp', group: 'Navigation', label: 'Experience', hint: 'Where I have worked', icon: <Briefcase className="size-4" />, run: () => scrollTo('experience') },
    { id: 'n-stack', group: 'Navigation', label: 'Stack', hint: 'What I build with', icon: <Layers className="size-4" />, run: () => scrollTo('stack') },
    { id: 'n-edu', group: 'Navigation', label: 'Education', hint: 'Degrees and certifications', icon: <GraduationCap className="size-4" />, run: () => scrollTo('education') },
    { id: 'n-blog', group: 'Navigation', label: 'Blog', hint: 'Notes from building AI systems', icon: <Newspaper className="size-4" />, run: () => (window.location.hash = blogHref) },
    ...posts.map((p) => ({
      id: `b-${p.slug}`,
      group: 'Blog posts',
      label: p.title,
      hint: p.summary,
      keywords: p.tags.join(' '),
      icon: <BookOpen className="size-4" />,
      run: () => (window.location.hash = postHref(p.slug)),
    })),
    ...projects.map((p, n) => ({
      id: `p-${n}`,
      group: 'Projects',
      label: p.title,
      hint: p.tags.slice(0, 2).join(' · '),
      keywords: p.tags.join(' ') + ' ' + (p.kind ?? ''),
      icon: <FolderGit2 className="size-4" />,
      run: () => openProject(n),
    })),
    { id: 's-gh', group: 'Social', label: 'GitHub', hint: 'View my GitHub profile', icon: <FaGithub className="size-4" />, external: true, run: () => go(profile.github) },
    { id: 's-li', group: 'Social', label: 'LinkedIn', hint: 'Connect on LinkedIn', icon: <FaLinkedin className="size-4" />, external: true, run: () => go(profile.linkedin) },
    { id: 's-ig', group: 'Social', label: 'Instagram', hint: 'View my Instagram profile', icon: <FaInstagram className="size-4" />, external: true, run: () => go(profile.instagram) },
    { id: 'o-resume', group: 'Others', label: 'Resume', hint: 'Open my resume (PDF)', icon: <FileText className="size-4" />, external: true, run: () => go(profile.resume) },
    { id: 'o-email', group: 'Others', label: 'Email me', hint: profile.email, icon: <Mail className="size-4" />, run: () => (window.location.href = `mailto:${profile.email}`) },
    {
      id: 'o-copy',
      group: 'Others',
      label: 'Copy email',
      hint: 'Copy my address to the clipboard',
      icon: <Copy className="size-4" />,
      run: () => void navigator.clipboard?.writeText(profile.email).catch(() => {}),
    },
    { id: 'o-call', group: 'Others', label: 'Call', hint: profile.phone, icon: <Phone className="size-4" />, run: () => (window.location.href = profile.phoneHref) },
    { id: 'o-theme', group: 'Others', label: 'Switch theme', hint: 'Light or dark', icon: <Moon className="size-4" />, run: toggleTheme },
  ]
}

export function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const items = useMemo(buildItems, [])
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const pending = useRef<(() => void) | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return items
    return items.filter((it) => `${it.label} ${it.hint ?? ''} ${it.keywords ?? ''} ${it.group}`.toLowerCase().includes(t))
  }, [items, q])

  useEffect(() => setActive(0), [q])
  useEffect(() => {
    if (open) {
      setQ('')
      setActive(0)
    }
  }, [open])
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  // Runs the chosen command once the palette has gone, so scrolling isn't cut short.
  const flush = () => {
    const f = pending.current
    pending.current = null
    f?.()
  }
  const choose = (it: Item) => {
    if (it.external) {
      it.run()
      onClose()
      return
    }
    pending.current = it.run
    onClose()
    setTimeout(flush, 400)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const it = filtered[active]
      if (it) choose(it)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    }
  }

  let lastGroup = ''
  return (
    <AnimatePresence onExitComplete={flush}>
      {open && (
        <motion.div
          key="palette"
          className="fixed inset-0 z-50 grid place-items-start justify-center px-4 pt-[18vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="absolute inset-0 bg-bg/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative w-full max-w-[32rem] overflow-hidden rounded-xl border border-line bg-bg shadow-2xl shadow-black/20"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={onKey}
          >
            <label className="m-1.5 flex items-center gap-2 rounded-lg bg-panel px-3">
              <Search className="size-4 text-fg-3" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search the site"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={filtered[active] ? `pal-${filtered[active].id}` : undefined}
                className="h-10 w-full bg-transparent text-[0.92rem] text-fg outline-none placeholder:text-fg-3"
              />
            </label>
            <div id="palette-list" ref={listRef} role="listbox" className="max-h-[min(22rem,55vh)] overflow-y-auto overscroll-contain pb-1.5">
              {filtered.length === 0 && <p className="px-4 py-8 text-center text-sm text-fg-3">Nothing matches “{q}”.</p>}
              {filtered.map((it, n) => {
                const head = it.group !== lastGroup
                lastGroup = it.group
                return (
                  <div key={it.id}>
                    {head && <p className="eyebrow px-3 pt-3 pb-1.5 text-[0.66rem]">{it.group}</p>}
                    <div
                      id={`pal-${it.id}`}
                      data-index={n}
                      role="option"
                      aria-selected={n === active}
                      onMouseMove={() => setActive(n)}
                      onClick={() => choose(it)}
                      className={cn(
                        'mx-1.5 flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2',
                        n === active ? 'bg-panel text-fg' : 'text-fg-2',
                      )}
                    >
                      <span className="text-fg-3">{it.icon}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.88rem] text-fg">{it.label}</span>
                        {it.hint && <span className="block truncate text-[0.74rem] text-fg-3">{it.hint}</span>}
                      </span>
                      {it.external && <ArrowUpRight className="size-3.5 text-fg-3" />}
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex items-center justify-between border-t border-line px-3 py-2 font-mono text-[0.66rem] text-fg-3">
              <span>
                <kbd className="rounded border border-line px-1">↑↓</kbd> navigate
              </span>
              <span>
                <kbd className="rounded border border-line px-1">↵</kbd> select
              </span>
              <span>
                <kbd className="rounded border border-line px-1">esc</kbd> close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
