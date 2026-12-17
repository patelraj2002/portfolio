import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

/** A small dot that follows the pointer and grows into a label over anything with data-cursor. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 600, damping: 40 })
  const sy = useSpring(y, { stiffness: 600, damping: 40 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine)
    if (!fine) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(t?.dataset.cursor ?? null)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!enabled) return null
  return (
    <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[95]" style={{ x: sx, y: sy }}>
      <AnimatePresence mode="wait">
        {label ? (
          <motion.span
            animate={{ scale: 1, opacity: 1 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[10px] text-paper uppercase tracking-[0.16em]"
            exit={{ scale: 0.4, opacity: 0 }}
            initial={{ scale: 0.4, opacity: 0 }}
            key={label}
          >
            {label}
          </motion.span>
        ) : (
          <motion.span
            animate={{ scale: 1 }}
            className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ac"
            initial={{ scale: 0 }}
            key="dot"
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
