import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Heading, Label, Reveal, Section } from '@/components/site/bits'
import { CoverLarge, CoverThumb } from '@/components/site/Covers'
import { Pipeline } from '@/components/site/Pipeline'
import { openProject } from '@/components/site/commands'
import { useDissolve } from '@/components/site/useDissolve'
import { type Project, projectNotes, projects } from '@/content'
import { cn } from '@/lib/utils'

const ROW = 84

/** A hand-drawn arrow that draws itself in. */
function Scribble({ flip }: { flip?: boolean }) {
  return (
    <svg aria-hidden className={cn('h-8 w-16 shrink-0', flip && '-scale-x-100')} fill="none" viewBox="0 0 64 32">
      <motion.path
        d="M2 22 C 18 6, 38 4, 56 14 M56 14 L 46 8 M56 14 L 48 22"
        initial={{ pathLength: 0 }}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        transition={{ duration: 0.9, ease: 'easeOut' }}
        viewport={{ once: true }}
        whileInView={{ pathLength: 1 }}
      />
    </svg>
  )
}

/** The image enters in vertical slices, each sliding up a moment after the last. */
function Sliced({ src, alt }: { src: string; alt: string }) {
  const n = 6
  return (
    <div className="relative size-full">
      <img alt={alt} className="invisible size-full object-contain" src={src} />
      {Array.from({ length: n }, (_, i) => (
        <motion.div
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          className="absolute inset-0"
          initial={{ clipPath: `inset(100% ${100 - ((i + 1) / n) * 100}% 0% ${(i / n) * 100}%)` }}
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed slices
          key={i}
          style={{ clipPath: `inset(0% ${100 - ((i + 1) / n) * 100}% 0% ${(i / n) * 100}%)` }}
          transition={{ delay: i * 0.06, duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.img
            alt=""
            animate={{ y: 0 }}
            className="size-full object-contain"
            initial={{ y: i % 2 ? 40 : -40 }}
            src={src}
            transition={{ delay: i * 0.06, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
      ))}
    </div>
  )
}

function ProjectView({ index, onClose }: { index: number; onClose: () => void }) {
  const p: Project = projects[index]
  const [img, setImg] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const { dissolve, filter } = useDissolve(ref)
  const close = useCallback(() => dissolve(onClose), [dissolve, onClose])

  useEffect(() => {
    closeBtn.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (p.images.length < 2) return
      if (e.key === 'ArrowRight') setImg((i) => (i + 1) % p.images.length)
      if (e.key === 'ArrowLeft') setImg((i) => (i - 1 + p.images.length) % p.images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [close, p.images.length])

  return (
    <motion.div
      animate={{ opacity: 1 }}
      aria-label={p.title}
      aria-modal="true"
      className="fixed inset-0 z-[80] bg-black/40 p-2 backdrop-blur-md sm:p-4"
      initial={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && close()}
      role="dialog"
    >
      {filter}
      <motion.div
        animate={{ y: 0, scale: 1 }}
        className="grid size-full overflow-hidden rounded-[24px] bg-paper shadow-2xl lg:grid-cols-[1.45fr_1fr]"
        initial={{ y: 40, scale: 0.97 }}
        ref={ref}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      >
        <div className="relative flex min-h-[45vh] flex-col bg-[#141413] text-[#efece5]">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:36px_36px]" />
          <div className="relative flex items-center justify-between p-4 font-mono text-[10px] text-white/50 uppercase tracking-[0.16em]">
            {p.images.length ? (
              <>
                <span>
                  img {String(img + 1).padStart(2, '0')} / {String(p.images.length).padStart(2, '0')}
                </span>
                <span>← → to browse</span>
              </>
            ) : (
              <>
                <span>{p.cover === 'revenue' ? 'How it works' : 'Sketch'}</span>
                <span>{p.kind}</span>
              </>
            )}
          </div>
          <div className="relative flex-1 p-4 sm:p-10">
            {p.cover ? (
              <CoverLarge cover={p.cover} />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div className="size-full" exit={{ opacity: 0, filter: 'blur(8px)' }} key={img}>
                  <Sliced alt={`${p.title}, image ${img + 1}`} src={p.images[img].src} />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
          {p.images.length > 1 && (
            <div className="relative flex items-center justify-between gap-3 p-4">
              <div className="flex gap-2">
                {p.images.map((im, i) => (
                  <button
                    aria-label={`Image ${i + 1}`}
                    className={cn('h-10 w-14 overflow-hidden rounded-md opacity-40 ring-white transition-opacity hover:opacity-80', i === img && 'opacity-100 ring-1')}
                    key={im.src}
                    onClick={() => setImg(i)}
                    type="button"
                  >
                    <img alt="" className="size-full object-cover" src={im.src} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button aria-label="Previous image" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" onClick={() => setImg((i) => (i - 1 + p.images.length) % p.images.length)} type="button">
                  <ArrowLeft className="size-4" />
                </button>
                <button aria-label="Next image" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" onClick={() => setImg((i) => (i + 1) % p.images.length)} type="button">
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col overflow-y-auto p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <Label>Project {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</Label>
            <button
              className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] hover:bg-paper-2"
              data-cursor="dissolve"
              onClick={close}
              ref={closeBtn}
              type="button"
            >
              Close <X className="size-3.5" />
            </button>
          </div>
          {p.kind && <p className="mt-10 w-fit rounded-full bg-ac/10 px-3 py-1 font-mono text-[10px] text-ac uppercase tracking-[0.14em]">{p.kind}</p>}
          <h3 className={cn('font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl', p.kind ? 'mt-4' : 'mt-10')}>{p.title}</h3>
          <p className="mt-6 text-ink-2 text-lg leading-relaxed">{p.description}</p>
          {p.points && (
            <ul className="mt-6 space-y-2.5">
              {p.points.map((pt) => (
                <li className="flex gap-3 text-[15px] text-ink-2 leading-snug" key={pt}>
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ac" />
                  {pt}
                </li>
              ))}
            </ul>
          )}
          {p.link && (
            <a
              className="chrome mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 font-medium text-sm"
              href={p.link.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {p.link.label} <ArrowUpRight className="size-4" />
            </a>
          )}
          <dl className="mt-10 divide-y divide-line border-line border-y font-mono text-[11px] uppercase tracking-[0.14em]">
            {p.tags.map((t, i) => (
              <div className="flex justify-between py-3" key={t}>
                <dt className="text-ink-3">{i === 0 ? 'Tags' : ''}</dt>
                <dd>{t}</dd>
              </div>
            ))}
            <div className="flex justify-between py-3">
              <dt className="text-ink-3">Note</dt>
              <dd className="font-hand text-ac text-xl normal-case tracking-normal">{projectNotes[index]}</dd>
            </div>
          </dl>
          <div className="mt-auto flex justify-between pt-10">
            <button className="font-mono text-[11px] uppercase tracking-[0.14em] hover:text-ac" onClick={() => dissolve(() => openProject((index - 1 + projects.length) % projects.length))} type="button">
              ← Previous
            </button>
            <button className="font-mono text-[11px] uppercase tracking-[0.14em] hover:text-ac" onClick={() => dissolve(() => openProject((index + 1) % projects.length))} type="button">
              Next →
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/** One card with every project on a row, on an accent blueprint, with handwritten notes in the margins. */
export function Work() {
  const [open, setOpen] = useState<number | null>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const on = (e: Event) => {
      lastFocus.current = document.activeElement as HTMLElement
      setOpen(null)
      requestAnimationFrame(() => setOpen((e as CustomEvent<number>).detail))
    }
    window.addEventListener('open-project', on)
    return () => window.removeEventListener('open-project', on)
  }, [])

  const close = useCallback(() => {
    setOpen(null)
    lastFocus.current?.focus?.()
  }, [])

  return (
    <Section className="px-5 py-24 sm:px-10 sm:py-32" id="work">
      <Heading accent="work." index="02" kicker="Work" title="Selected" />
      <Featured />
      <div
        className="relative overflow-hidden rounded-[28px] bg-ac px-4 py-16 text-white sm:px-8 sm:py-20"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 50% 0%, rgb(255 255 255 / 0.22), transparent 60%), linear-gradient(to right, rgb(255 255 255 / 0.13) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.13) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        }}
      >
        <div className="mx-auto mb-8 max-w-xl">
          <p className="text-sm text-white/60">Raj Chovatiya</p>
          <p className="relative w-fit text-lg">
            AI Engineer
            <svg aria-hidden className="absolute -bottom-2 left-0 h-3 w-full" preserveAspectRatio="none" viewBox="0 0 100 10">
              <motion.path
                d="M1 6 C 30 2, 60 9, 99 4"
                fill="none"
                initial={{ pathLength: 0 }}
                stroke="white"
                strokeLinecap="round"
                strokeWidth="2.5"
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                whileInView={{ pathLength: 1 }}
              />
            </svg>
          </p>
          <p className="mt-2 text-sm text-white/45">Turning complex data into intelligent, user-centric solutions.</p>
        </div>

        <div className="relative mx-auto max-w-xl">
          {/* Margin notes, desktop. */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 hidden min-[1440px]:block" style={{ left: -232, width: 220 }}>
            {projectNotes.map((n, i) =>
              i % 2 === 0 ? (
                <div className="absolute right-0 flex items-center gap-1 text-white" key={n} style={{ top: 70 + i * (ROW + 1) }}>
                  <span className="max-w-[150px] text-right font-hand text-[23px] leading-[0.95]">{n}</span>
                  <Scribble />
                </div>
              ) : null,
            )}
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 hidden min-[1440px]:block" style={{ right: -232, width: 220 }}>
            {projectNotes.map((n, i) =>
              i % 2 === 1 ? (
                <div className="absolute left-0 flex items-center gap-1 text-white" key={n} style={{ top: 70 + i * (ROW + 1) }}>
                  <Scribble flip />
                  <span className="max-w-[150px] font-hand text-[23px] leading-[0.95]">{n}</span>
                </div>
              ) : null,
            )}
          </div>

          <motion.div
            className="overflow-hidden rounded-[24px] bg-[#fbfaf7] text-[#151413] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45)]"
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          >
            <p className="px-6 pt-5 pb-3 font-mono text-[11px] text-[#8d8980] uppercase tracking-[0.16em]">Selected work</p>
            <ul>
              {projects.map((p, i) => (
                <li className="border-[#151413]/10 border-t" id={`project-${i + 1}`} key={p.title}>
                  <button
                    className="group flex w-full items-center gap-4 px-5 text-left transition-colors hover:bg-[#151413]/[0.04]"
                    data-cursor="open"
                    onClick={(e) => {
                      lastFocus.current = e.currentTarget
                      setOpen(i)
                    }}
                    style={{ height: ROW }}
                    type="button"
                  >
                    <span className="size-12 shrink-0 overflow-hidden rounded-[14px] bg-[#e9e6de] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]">
                      {p.cover ? (
                        <span className="block size-full transition-transform duration-500 group-hover:scale-110">
                          <CoverThumb cover={p.cover} />
                        </span>
                      ) : (
                        <img alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" src={p.images[0].src} />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate font-medium">{p.title}</span>
                        {p.kind && (
                          <span className={cn('shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]', i === 0 ? 'bg-ac text-white' : 'bg-[#151413]/[0.06] text-[#55524c]')}>
                            {p.kind.split(' · ')[i === 0 ? 1 : 0]}
                          </span>
                        )}
                      </span>
                      <span className="block truncate text-[#8d8980] text-sm">
                        {p.tags.slice(0, 2).join(' · ')}
                        <span className="font-hand text-[18px] text-ac min-[1440px]:hidden"> — {projectNotes[i]}</span>
                      </span>
                    </span>
                    <span className="font-mono text-[#8d8980] text-[11px]">{String(i + 1).padStart(2, '0')}</span>
                    <ArrowUpRight className="size-4 text-[#8d8980] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ac" />
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <p className="mt-8 text-center font-mono text-[11px] text-white/60 uppercase tracking-[0.16em]">
          {projects.length} projects · open one to see it in full
        </p>
      </div>
      <AnimatePresence>{open !== null && <ProjectView index={open} key={open} onClose={close} />}</AnimatePresence>
    </Section>
  )
}

/** The one build shown up front: Revenue Agentic OS, with its pipeline drawn out. */
function Featured() {
  const i = projects.findIndex((p) => p.cover === 'revenue')
  if (i < 0) return null
  const p = projects[i]
  return (
    <Reveal className="mb-10">
      <div className="relative overflow-hidden rounded-[28px] bg-[#141413] p-6 text-[#efece5] sm:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--ac), transparent 65%)' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:36px_36px]" />
        <div className="relative grid gap-10 xl:grid-cols-[0.8fr_1.4fr] xl:items-center">
          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] text-white/55 uppercase tracking-[0.16em]">
              <span className="size-1.5 animate-pulse rounded-full bg-ac" /> Featured build · built by me
            </p>
            <h3 className="mt-5 font-serif text-5xl leading-[0.92] tracking-tight sm:text-6xl">
              Revenue <em className="text-ac">Agentic</em> OS
            </h3>
            <p className="mt-5 text-white/70 leading-relaxed">{p.description}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {['Evidence tracking', 'Versioning', 'Permission-aware', 'Reproducible scores'].map((t) => (
                <li className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em]" key={t}>
                  {t}
                </li>
              ))}
            </ul>
            <button
              className="chrome mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-medium text-sm"
              data-cursor="open"
              onClick={() => openProject(i)}
              type="button"
            >
              Open the build <ArrowUpRight className="size-4" />
            </button>
          </div>
          <Pipeline />
        </div>
      </div>
    </Reveal>
  )
}
