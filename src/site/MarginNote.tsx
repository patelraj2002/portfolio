import { motion, useReducedMotion } from 'motion/react'

/** A short handwritten aside in the right margin, with a drawn arrow back to its section. */
export function MarginNote({ text }: { text: string }) {
  const still = useReducedMotion()
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute top-[4.2rem] left-full ml-8 hidden w-36 xl:block"
      initial={still ? false : { opacity: 0, x: 8, rotate: -2 }}
      whileInView={{ opacity: 1, x: 0, rotate: -4 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <svg viewBox="0 0 64 40" className="-ml-7 h-5 w-8 text-fg-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <motion.path
          d="M58 34 C 44 38, 22 32, 8 10"
          initial={still ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.45, ease: 'easeInOut' }}
        />
        <motion.path
          d="M8 10 L 7 20 M8 10 L 16 15"
          initial={still ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
        />
      </svg>
      <p className="font-hand text-[0.92rem] leading-[1.1] text-fg-3">{text}</p>
    </motion.div>
  )
}

/** The same aside on phones and tablets, where there is no margin: a line under the heading. */
export function InlineNote({ text }: { text: string }) {
  return (
    <p aria-hidden className="mt-2 flex items-start gap-1.5 font-hand text-[0.9rem] leading-tight text-fg-3 xl:hidden">
      <svg viewBox="0 0 24 20" className="mt-0.5 h-3 w-4 shrink-0 text-fg-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M20 17 C 12 18, 6 13, 5 3 M5 3 L 2 8 M5 3 L 9 7" />
      </svg>
      <span className="-rotate-1">{text}</span>
    </p>
  )
}
