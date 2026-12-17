import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** The small "+" that marks where two rules cross. */
export function Cross({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('pointer-events-none absolute z-10 size-[13px] text-ink-3', className)}>
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current" />
    </span>
  )
}

/** Mono caps label, like "(01) About". */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('font-mono text-[11px] text-ink-3 uppercase tracking-[0.16em]', className)}>{children}</p>
}

/** Comes into focus as it scrolls into view. */
export function Reveal({ className, delay = 0, ...rest }: HTMLMotionProps<'div'> & { delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
      transition={{ delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: '-8% 0px' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      {...rest}
    />
  )
}

/** A section heading: a numbered label and a serif title with an italic accent. */
export function Heading({ index, kicker, title, accent }: { index: string; kicker: string; title: string; accent?: string }) {
  return (
    <div className="mb-12 sm:mb-16">
      <Label>
        ({index}) {kicker}
      </Label>
      <Reveal>
        <h2 className="mt-4 max-w-4xl font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl">
          {title} {accent && <em className="text-ac">{accent}</em>}
        </h2>
      </Reveal>
    </div>
  )
}

/** A section with a top rule and crosses at the corners where it meets the page frame. */
export function Section({ id, className, children, dark }: { id: string; className?: string; children: ReactNode; dark?: boolean }) {
  return (
    <section className={cn('relative border-line border-t', dark && 'dark', className)} id={id}>
      <Cross className="-top-[7px] -left-[7px]" />
      <Cross className="-top-[7px] -right-[7px]" />
      {children}
    </section>
  )
}
