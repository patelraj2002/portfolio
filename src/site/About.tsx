import { motion } from 'motion/react'
import { useReduced } from '@/hooks/useReduced'

/** A short note in Raj's voice, beside a real photo of him. */
export function About() {
  const reduced = useReduced()
  return (
    <div className="grid gap-8 sm:grid-cols-[minmax(0,13rem)_1fr] sm:items-start">
      <motion.figure
        className="mx-auto w-52 sm:mx-0 sm:w-full"
        initial={reduced ? false : { rotate: 0 }}
        whileInView={reduced ? undefined : { rotate: -2.5 }}
        whileHover={reduced ? undefined : { rotate: 0, scale: 1.02 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      >
        <div className="rounded-sm border border-line bg-panel p-2 pb-3 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]">
          <picture>
            <source srcSet="./media/img/me/raj-about.webp" type="image/webp" />
            <img
              src="./media/img/me/raj-about.jpg"
              alt="Raj Chovatiya standing in front of a wall of framed artworks at an exhibition"
              width={640}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-[2px] object-cover"
            />
          </picture>
          <figcaption className="mt-2 text-center font-serif text-[1.05rem] italic text-fg-2">me, at an art show</figcaption>
        </div>
      </motion.figure>

      <div className="space-y-4 text-[0.97rem] leading-7 text-fg-2">
        <p className="font-serif text-[1.6rem] leading-tight italic text-fg">Hi, I'm Raj.</p>
        <p>
          I build AI that people lean on at work: an HR assistant that answers payroll and leave questions, a voice
          interviewer that talks to candidates in their own language, an inbox that sorts itself.
        </p>
        <p>
          The part I care about most is that it behaves the same tomorrow as it did today. So the logic that has to be
          right lives in plain code, the model does what it's good at, and every change gets tested before it ships.
        </p>
        <p>
          Away from office work, I build my own things too, like{' '}
          <a href="#/work/oryva" className="font-medium text-fg underline decoration-line underline-offset-4 hover:decoration-fg">
            Oryva
          </a>
          . If you're working on something like this, I'd like to hear about it.
        </p>
      </div>
    </div>
  )
}
