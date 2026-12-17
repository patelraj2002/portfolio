import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * A soft glowing orb: rotating colour fields, drifting blobs, a white core, a
 * moving rim light and a few sparks. It leans toward the pointer and spins
 * faster while `busy` is on.
 */
export function Orb({ className, busy = false }: { className?: string; busy?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 120, damping: 14 })
  const ry = useSpring(useTransform(mx, [-1, 1], [-12, 12]), { stiffness: 120, damping: 14 })
  const speed = busy ? 0.35 : 1

  return (
    <div
      className={cn('relative aspect-square [perspective:900px]', className)}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
        my.set(((e.clientY - r.top) / r.height) * 2 - 1)
      }}
      ref={ref}
    >
      {/* Coloured shadow on the paper. */}
      <div className="absolute inset-x-[12%] -bottom-[6%] h-[18%] rounded-[50%] bg-ac/40 blur-2xl" />
      <motion.div
        animate={{ scale: busy ? 1.04 : 1 }}
        className="relative size-full overflow-hidden rounded-full [isolation:isolate]"
        style={{ rotateX: rx, rotateY: ry, boxShadow: 'inset 0 0 40px rgb(255 255 255 / 0.35), 0 30px 80px -30px var(--ac)' }}
        transition={{ type: 'spring', stiffness: 160, damping: 16 }}
      >
        <div
          className="absolute -inset-[25%] animate-spin blur-xl"
          style={{
            animationDuration: `${16 * speed}s`,
            background: 'conic-gradient(from 0deg, var(--ac), var(--ac-2), var(--ac-3), var(--ac-2), var(--ac))',
          }}
        />
        <div
          className="absolute top-[8%] left-[6%] size-[62%] animate-spin rounded-full opacity-80 mix-blend-screen blur-2xl"
          style={{ animationDuration: `${11 * speed}s`, background: 'radial-gradient(circle at 30% 30%, var(--ac-3), transparent 65%)', transformOrigin: '80% 80%' }}
        />
        <div
          className="absolute right-[4%] bottom-[6%] size-[58%] animate-spin rounded-full opacity-70 mix-blend-screen blur-2xl [animation-direction:reverse]"
          style={{ animationDuration: `${9 * speed}s`, background: 'radial-gradient(circle at 60% 60%, var(--ac-2), transparent 65%)', transformOrigin: '20% 20%' }}
        />
        <div className="orb-core absolute inset-[22%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.95),rgb(255_255_255/0)_68%)] blur-md" />
        <div
          className="absolute inset-0 animate-spin rounded-full"
          style={{
            animationDuration: `${6 * speed}s`,
            background: 'conic-gradient(from 0deg, transparent 0 70%, rgb(255 255 255 / 0.9) 82%, transparent 92%)',
            mask: 'radial-gradient(circle, transparent 62%, #000 66%, #000 70%, transparent 74%)',
            filter: 'blur(3px)',
          }}
        />
        {Array.from({ length: 9 }, (_, i) => (
          <span
            className="orb-spark absolute size-[3px] rounded-full bg-white"
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed decoration
            key={i}
            style={{ left: `${18 + ((i * 37) % 64)}%`, top: `${30 + ((i * 23) % 50)}%`, animationDelay: `${i * 0.55}s`, animationDuration: `${(4 + (i % 3)) * speed}s` }}
          />
        ))}
        {/* Glass highlight. */}
        <div className="absolute top-[7%] left-[18%] h-[22%] w-[46%] -rotate-12 rounded-[50%] bg-gradient-to-b from-white/70 to-white/0 blur-[2px]" />
      </motion.div>
    </div>
  )
}
