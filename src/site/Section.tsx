import type { ReactNode } from 'react'
import { motion } from 'motion/react'

/** A titled block of the page, with a small mono label like a printed index. */
export function Section({
  id,
  label,
  note,
  action,
  children,
}: {
  id: string
  label: string
  note?: string
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <motion.section
      id={id}
      className="pt-20"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="eyebrow">{label}</h2>
        {action}
      </div>
      {note && <p className="mt-2 text-[0.95rem] text-fg-2">{note}</p>}
      <div className="mt-6">{children}</div>
    </motion.section>
  )
}
