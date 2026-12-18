import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'

export type Shot = { src: string; width: number; height: number; caption: string }

const EVENT = 'open-shot'
/** Opens a screenshot full size from anywhere on the page. */
export const openShot = (shot: Shot) => window.dispatchEvent(new CustomEvent(EVENT, { detail: shot }))

export function Lightbox() {
  const [shot, setShot] = useState<Shot | null>(null)

  useEffect(() => {
    const on = (e: Event) => setShot((e as CustomEvent<Shot>).detail)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setShot(null)
    window.addEventListener(EVENT, on)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener(EVENT, on)
      window.removeEventListener('keydown', key)
    }
  }, [])

  return (
    <AnimatePresence>
      {shot && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal
          aria-label={shot.caption}
          className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShot(null)}
        >
          <motion.figure
            className="flex max-h-full max-w-5xl flex-col items-center gap-3"
            initial={{ scale: 0.94, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={shot.src}
              width={shot.width}
              height={shot.height}
              alt={shot.caption}
              className="max-h-[80vh] w-auto rounded-lg object-contain shadow-2xl"
            />
            <figcaption className="font-mono text-[0.72rem] text-white/70">{shot.caption}</figcaption>
          </motion.figure>
          <button
            type="button"
            aria-label="Close"
            className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
