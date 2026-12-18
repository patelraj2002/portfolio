import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { featuredCount, projects } from '@/content'
import { cn } from '@/lib/utils'
import { openShot } from '@/site/Lightbox'

/** Other parts of the page ask for a project to open with this event. */
export const OPEN_PROJECT = 'open-project'
export const openProject = (index: number) => window.dispatchEvent(new CustomEvent(OPEN_PROJECT, { detail: index }))
export const projectId = (index: number) => `project-${index + 1}`

export function Projects() {
  const [open, setOpen] = useState<number | null>(null)
  const [all, setAll] = useState(false)

  useEffect(() => {
    const on = (e: Event) => {
      const i = (e as CustomEvent<number>).detail
      if (i >= featuredCount) setAll(true)
      setOpen(i)
      requestAnimationFrame(() => document.getElementById(projectId(i))?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
    window.addEventListener(OPEN_PROJECT, on)
    return () => window.removeEventListener(OPEN_PROJECT, on)
  }, [])

  const shown = all ? projects : projects.slice(0, featuredCount)
  return (
    <>
    <ul className="divide-y divide-line border-b border-line">
      {shown.map((p, i) => {
        const isOpen = open === i
        return (
          <li key={p.title} id={projectId(i)}>
            <div className="group flex items-start gap-3 py-4">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${projectId(i)}-body`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="min-w-0 flex-1 text-left"
              >
                <span className="flex flex-wrap items-center gap-2 text-[0.95rem] text-fg">
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">{p.title}</span>
                  {p.kind && (
                    <span className="rounded-full border border-line px-2 py-px font-mono text-[0.6rem] tracking-wider text-fg-3 uppercase">
                      {p.kind}
                    </span>
                  )}
                </span>
                <span className="mt-1 line-clamp-2 block text-[0.82rem] leading-6 text-fg-2">{p.description}</span>
              </button>
              {p.images[0] && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="mt-0.5 hidden h-11 w-16 shrink-0 overflow-hidden rounded-md border border-line bg-panel sm:block"
                >
                  <img src={p.images[0].src} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </button>
              )}
              <div className="flex shrink-0 items-center gap-1 pt-0.5 text-fg-3">
                {p.link && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${p.link.label}`}
                    className="grid size-7 place-items-center rounded-md transition-colors hover:bg-panel hover:text-fg"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="grid size-7 place-items-center rounded-md transition-colors hover:bg-panel hover:text-fg"
                >
                  <Plus className={cn('size-4 transition-transform duration-300', isOpen && 'rotate-45')} />
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${projectId(i)}-body`}
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 pb-6">
                    <p className="text-[0.88rem] leading-7 text-fg-2">{p.description}</p>
                    {p.points && (
                      <ul className="space-y-1.5 text-[0.85rem] leading-6 text-fg-2">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-2">
                            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-fg-3" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    )}
                    {p.images.length > 0 && (
                      <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
                        {p.images.map((im) => (
                          <button
                            key={im.src}
                            type="button"
                            onClick={() => openShot({ ...im, caption: p.title })}
                            aria-label={`View ${p.title} screenshot full size`}
                            className="shrink-0 snap-start overflow-hidden rounded-md border border-line bg-panel"
                          >
                            <img
                              src={im.src}
                              width={im.width}
                              height={im.height}
                              alt={`${p.title} screenshot`}
                              loading="lazy"
                              className="h-44 w-auto object-cover transition-transform duration-500 hover:scale-[1.03]"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded bg-panel px-2 py-0.5 font-mono text-[0.68rem] text-fg-2">
                          {t}
                        </span>
                      ))}
                      {p.link && (
                        <a
                          href={p.link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-auto inline-flex items-center gap-1 font-mono text-[0.72rem] text-fg underline decoration-line underline-offset-4 hover:decoration-fg"
                        >
                          {p.link.label}
                          <ArrowUpRight className="size-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
    {projects.length > featuredCount && (
      <button
        type="button"
        onClick={() => setAll((a) => !a)}
        className="mt-4 font-mono text-[0.72rem] text-fg-3 underline decoration-line underline-offset-4 transition-colors hover:text-fg"
      >
        {all ? 'Show fewer' : `See all ${projects.length} projects`}
      </button>
    )}
    </>
  )
}
