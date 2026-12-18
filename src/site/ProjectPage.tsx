import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Maximize2 } from 'lucide-react'
import { projects, projectSlug, type Project } from '@/content'
import { Cover } from '@/site/Covers'
import { openShot } from '@/site/Lightbox'
import { projectHref } from '@/site/route'

const page = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
}

function Photo({ p, im, i, large }: { p: Project; im: Project['images'][number]; i: number; large?: boolean }) {
  return (
    <motion.button
      type="button"
      onClick={() => openShot({ ...im, caption: p.title })}
      aria-label={`View ${p.title} photo ${i + 1} full size`}
      className="group relative block w-full overflow-hidden rounded-lg border border-line bg-panel"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(i * 0.06, 0.3), duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <img
        src={im.src}
        width={im.width}
        height={im.height}
        alt={`${p.title} photo ${i + 1}`}
        loading={large ? 'eager' : 'lazy'}
        className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${large ? 'max-h-[26rem]' : 'aspect-[4/3]'}`}
      />
      <span className="absolute top-2 right-2 grid size-7 place-items-center rounded-md bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100">
        <Maximize2 className="size-3.5" />
      </span>
    </motion.button>
  )
}

export function ProjectPage({ slug }: { slug: string }) {
  const i = projects.findIndex((p) => projectSlug(p) === slug)
  const p = projects[i]
  if (!p)
    return (
      <div className="pt-16">
        <p className="text-fg-2">That project doesn't exist.</p>
        <a href="#work" className="mt-4 inline-block text-fg underline underline-offset-4">
          See all projects
        </a>
      </div>
    )
  const next = projects[(i + 1) % projects.length]
  const [cover, ...rest] = p.images
  return (
    <motion.article key={slug} {...page} className="pt-16">
      <a href="#work" className="eyebrow inline-flex items-center gap-1.5 hover:text-fg">
        <ArrowLeft className="size-3" /> Projects
      </a>
      {p.kind && <p className="eyebrow mt-6 text-[0.66rem]">{p.kind}</p>}
      <h1 className="mt-2 font-serif text-[2.6rem] leading-[1.05] italic sm:text-5xl">{p.title}</h1>
      <p className="mt-5 text-[1rem] leading-7 text-fg-2">{p.description}</p>
      {p.link && (
        <a
          href={p.link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 font-mono text-[0.72rem] text-fg transition-colors hover:bg-panel"
        >
          {p.link.label}
          <ArrowUpRight className="size-3.5" />
        </a>
      )}

      <div className="mt-8">
        <Cover slug={slug} title={p.title} />
      </div>

      {p.useCase && (
        <section className="mt-10">
          <h2 className="eyebrow">The use case</h2>
          <p className="mt-4 text-[1rem] leading-8 text-fg">{p.useCase}</p>
        </section>
      )}

      {p.flow && p.flow.length > 0 && (
        <section className="mt-10">
          <h2 className="eyebrow">How it’s used</h2>
          <ol className="mt-5 space-y-0">
            {p.flow.map((step, n) => (
              <motion.li
                key={step}
                className="relative flex gap-4 pb-6 last:pb-0"
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: n * 0.08, duration: 0.45 }}
              >
                {n < p.flow!.length - 1 && <span aria-hidden className="absolute top-8 bottom-1 left-[13px] w-px bg-line" />}
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line bg-panel font-mono text-[0.7rem] text-fg-2">
                  {n + 1}
                </span>
                <span className="pt-0.5 text-[0.92rem] leading-7 text-fg-2">{step}</span>
              </motion.li>
            ))}
          </ol>
        </section>
      )}

      {cover && (
        <section className="mt-10 space-y-3">
          <h2 className="eyebrow">Screens</h2>
          <Photo p={p} im={cover} i={0} large />
          {rest.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {rest.map((im, n) => (
                <Photo key={im.src} p={p} im={im} i={n + 1} />
              ))}
            </div>
          )}
        </section>
      )}

      {p.points && p.points.length > 0 && (
        <section className="mt-10">
          <h2 className="eyebrow">How it works</h2>
          <ul className="mt-4 space-y-2.5 text-[0.92rem] leading-7 text-fg-2">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <span className="mt-[0.85em] h-px w-3 shrink-0 bg-fg-3" />
                {pt}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="eyebrow">Built with</h2>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="rounded bg-panel px-2 py-0.5 font-mono text-[0.72rem] text-fg-2">
              {t}
            </span>
          ))}
        </div>
      </section>

      {projects.length > 1 && (
        <a href={projectHref(projectSlug(next))} className="group mt-14 block rounded-lg border border-line p-5 transition-colors hover:bg-panel">
          <span className="eyebrow text-[0.66rem]">Next project</span>
          <span className="mt-2 block text-fg transition-transform duration-300 group-hover:translate-x-0.5">{next.title}</span>
        </a>
      )}
    </motion.article>
  )
}
