import { motion } from 'motion/react'
import { projects } from '@/content'
import { openShot } from '@/site/Lightbox'
import { openProject } from '@/site/Projects'

const shots = projects.flatMap((p, index) => p.images.map((im) => ({ ...im, caption: p.title, index })))

/** A scrolling strip of screenshots from past builds. */
export function Gallery() {
  return (
    <div className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:thin]">
      {shots.map((s, i) => (
        <motion.figure
          key={s.src}
          className="group w-60 shrink-0 snap-start"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px -40px' }}
          transition={{ delay: Math.min(i * 0.04, 0.4), duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            onClick={() => openShot(s)}
            aria-label={`View ${s.caption} screenshot`}
            className="block h-40 w-full overflow-hidden rounded-lg border border-line bg-panel"
          >
            <img
              src={s.src}
              width={s.width}
              height={s.height}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </button>
          <figcaption className="mt-2">
            <button
              type="button"
              onClick={() => openProject(s.index)}
              className="line-clamp-1 text-left font-mono text-[0.68rem] text-fg-3 transition-colors hover:text-fg"
            >
              {s.caption}
            </button>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  )
}
