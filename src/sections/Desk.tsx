import { motion } from 'motion/react'
import { useRef } from 'react'
import { Cross, Label } from '@/components/site/bits'
import { about, education, experience, profile, stats } from '@/content'
import { cn } from '@/lib/utils'

function Item({
  className,
  rotate,
  constraints,
  children,
  delay,
}: {
  className?: string
  rotate: number
  constraints: React.RefObject<HTMLDivElement | null>
  children: React.ReactNode
  delay: number
}) {
  return (
    <motion.div
      className={cn('relative shrink-0 cursor-grab touch-none active:cursor-grabbing', className)}
      data-cursor="drag"
      drag
      dragConstraints={constraints}
      dragElastic={0.15}
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      transition={{ delay, type: 'spring', stiffness: 120, damping: 16 }}
      viewport={{ once: true }}
      whileDrag={{ scale: 1.05, rotate: 0, zIndex: 20 }}
      whileHover={{ y: -6 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
    >
      {children}
    </motion.div>
  )
}

/** A strip of things on a desk that can be picked up and moved. */
export function Desk() {
  const ref = useRef<HTMLDivElement>(null)
  const now = experience.find((e) => e.current) ?? experience[0]
  const precision = stats.find((s) => s.suffix === '%' && s.value === 99)
  return (
    <div className="relative border-line border-t">
      <Cross className="-top-[7px] -left-[7px]" />
      <Cross className="-top-[7px] -right-[7px]" />
      <div className="flex items-center justify-between px-5 pt-5 sm:px-10">
        <Label>(00.1) On the desk</Label>
        <Label className="hidden sm:block">drag things around</Label>
      </div>
      <div
        className="flex min-h-[25rem] items-center gap-6 overflow-x-auto px-5 py-10 [scrollbar-width:none] sm:px-10 xl:justify-between xl:overflow-visible"
        ref={ref}
      >
        <Item constraints={ref} delay={0} rotate={-4}>
          <div className="w-72 rounded-[22px] border border-line bg-card p-4 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.4)]">
            <p className="mb-3 text-center font-mono text-[10px] text-ink-3 uppercase tracking-[0.16em]">Messages</p>
            <p className="mb-2 w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-paper-2 px-3 py-2 text-sm">so, what do you do?</p>
            <p className="mb-1.5 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ac px-3 py-2 text-sm text-white">{profile.intro}</p>
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ac px-3 py-2 text-sm text-white">{profile.headline}</p>
          </div>
        </Item>

        <Item constraints={ref} delay={0.08} rotate={3}>
          <div className="w-56 bg-[#ffe270] p-5 pt-7 text-[#2a2410] shadow-[0_18px_30px_-18px_rgb(0_0_0/0.45)]">
            <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-white/50 backdrop-blur-sm" />
            <p className="font-hand text-[26px] leading-tight">now:</p>
            <p className="font-hand text-[24px] leading-tight">
              {now.role} @ {now.org}
            </p>
            <p className="mt-1 font-hand text-[20px] text-[#6b5d1e]">since {now.period.split(/\s+[–-]/)[0]}</p>
            <p className="mt-3 font-hand text-[22px] leading-tight">✓ open to new collaborations</p>
          </div>
        </Item>

        <Item constraints={ref} delay={0.16} rotate={5}>
          <div className="relative w-52 overflow-hidden rounded-xl bg-ink p-5 text-paper shadow-[0_20px_36px_-20px_rgb(0_0_0/0.6)]">
            <span className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-paper" />
            <span className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-paper" />
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">{precision?.source ?? 'NeuralBlack'}</p>
            <p className="mt-2 font-serif text-7xl leading-none">
              {precision?.value ?? 99}
              <span className="text-ac">%</span>
            </p>
            <p className="mt-1 text-sm opacity-80">{precision?.label ?? 'precision'}</p>
            <p className="mt-4 border-paper/20 border-t border-dashed pt-3 font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">
              medical diagnostics AI
            </p>
          </div>
        </Item>

        <Item className="hidden md:block" constraints={ref} delay={0.24} rotate={-3}>
          <div className="w-60 border border-line bg-[repeating-linear-gradient(transparent_0_27px,var(--line)_27px_28px)] bg-card p-5 pt-6 shadow-[0_18px_30px_-20px_rgb(0_0_0/0.4)]">
            <span className="absolute inset-y-0 left-8 w-px bg-ac/40" />
            <p className="pl-6 font-mono text-[10px] text-ink-3 uppercase tracking-[0.16em]">{about.kicker} · education</p>
            <p className="mt-2 pl-6 font-hand text-[24px] leading-[28px]">{education.degree}</p>
            <p className="pl-6 font-hand text-[22px] text-ink-2 leading-[28px]">{education.school}</p>
          </div>
        </Item>
      </div>
    </div>
  )
}
