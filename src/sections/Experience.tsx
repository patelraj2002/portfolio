import NumberFlow from '@number-flow/react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useRef, useState } from 'react'
import { Heading, Label, Section } from '@/components/site/bits'
import { careerSpans, monthLabel } from '@/content'
import { cn } from '@/lib/utils'

/**
 * A timeline you scrub through. Drag the knob, click the track or use the arrow
 * keys, and the big readout and the role card follow.
 */
export function Experience() {
  const spans = useMemo(() => careerSpans(), [])
  const min = spans[0].start
  const max = Math.max(...spans.map((s) => s.end))
  const [month, setMonth] = useState(max)
  const track = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  // The newest role that covers this month.
  const roleIndex = (() => {
    for (let i = spans.length - 1; i >= 0; i--) if (month >= spans[i].start && month <= spans[i].end) return i
    return 0
  })()
  const role = spans[roleIndex]
  const pct = (m: number) => ((m - min) / (max - min)) * 100
  const at = monthLabel(month)

  const fromPointer = (clientX: number) => {
    const r = track.current?.getBoundingClientRect()
    if (!r) return
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width))
    setMonth(Math.round(min + p * (max - min)))
  }

  const years: number[] = []
  for (let m = min; m <= max; m++) if (m % 12 === 0) years.push(m)

  return (
    <Section className="px-5 py-24 sm:px-10 sm:py-32" id="experience">
      <Heading accent="worked." index="03" kicker="Experience" title="Where I've" />

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <Label>Reading · year.month</Label>
          <p className="mt-2 font-mono text-[clamp(4rem,11vw,9.5rem)] leading-none tracking-[-0.06em] tabular-nums">
            <NumberFlow format={{ useGrouping: false }} value={at.year} />
            <span className="text-ac">.</span>
            <NumberFlow format={{ minimumIntegerDigits: 2 }} value={at.month} />
          </p>
        </div>
        <div className="relative min-h-[15rem]">
          <AnimatePresence mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              key={role.org}
              transition={{ duration: 0.35 }}
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-ink-3 uppercase tracking-[0.14em]">
                <span>{role.period}</span>
                {role.current && (
                  <span className="flex items-center gap-1.5 rounded-full bg-ac px-2.5 py-1 text-white">
                    <span className="size-1.5 animate-pulse rounded-full bg-white" /> Current
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-serif text-4xl leading-none sm:text-5xl">{role.role}</h3>
              <p className="mt-2 font-medium">{role.org}</p>
              <p className="mt-4 text-ink-2 leading-relaxed">{role.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-16 select-none">
        {/* Role bars above the track. */}
        <div className="relative h-24">
          {spans.map((s, i) => (
            <button
              className={cn(
                'absolute h-9 overflow-hidden rounded-md border px-2 text-left transition-colors',
                i === roleIndex ? 'border-ac bg-ac text-white' : 'border-line bg-card text-ink-2 hover:border-ink-3',
              )}
              key={s.org}
              onClick={() => setMonth(s.end)}
              style={{ left: `${pct(s.start)}%`, width: `calc(${Math.max(pct(s.end) - pct(s.start), 3)}% - 4px)`, top: i % 2 ? 48 : 0 }}
              type="button"
            >
              <span aria-hidden className="hatch absolute inset-0 opacity-[0.12]" />
              <span className="relative block truncate font-mono text-[10px] uppercase leading-9 tracking-[0.12em]">{s.org}</span>
            </button>
          ))}
        </div>

        {/* The track. */}
        <div
          className="relative mt-3 h-14 cursor-ew-resize touch-none"
          data-cursor="scrub"
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            fromPointer(e.clientX)
          }}
          onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
          onPointerUp={() => {
            dragging.current = false
          }}
          ref={track}
        >
          <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
          {Array.from({ length: max - min + 1 }, (_, k) => {
            const m = min + k
            const big = m % 12 === 0
            return (
              <span
                className={cn('absolute top-1/2 w-px -translate-y-1/2', big ? 'h-6 bg-ink-3' : 'h-2.5 bg-line', m <= month && 'bg-ac')}
                key={m}
                style={{ left: `${pct(m)}%` }}
              />
            )
          })}
          <motion.div
            animate={{ left: `${pct(month)}%` }}
            aria-label="Timeline"
            aria-valuemax={max}
            aria-valuemin={min}
            aria-valuenow={month}
            aria-valuetext={`${at.name} ${at.year}, ${role.org}`}
            className="absolute top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink shadow-[0_0_0_6px_var(--paper),0_0_0_7px_var(--line)] outline-none focus-visible:shadow-[0_0_0_6px_var(--paper),0_0_0_8px_var(--ac)]"
            onKeyDown={(e) => {
              const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 12, PageDown: -12 }[e.key]
              if (step) setMonth((m) => Math.min(max, Math.max(min, m + step)))
              else if (e.key === 'Home') setMonth(min)
              else if (e.key === 'End') setMonth(max)
              else return
              e.preventDefault()
            }}
            role="slider"
            tabIndex={0}
            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          >
            <span className="absolute inset-[9px] rounded-full bg-ac" />
          </motion.div>
        </div>
        <div className="relative mt-2 h-5 font-mono text-[11px] text-ink-3">
          {years.map((m) => (
            <span className="absolute -translate-x-1/2" key={m} style={{ left: `${pct(m)}%` }}>
              {monthLabel(m).year}
            </span>
          ))}
          <span className="absolute right-0">today</span>
        </div>
        <Label className="mt-6">Drag the knob, click a role, or use ← → on the knob.</Label>
      </div>
    </Section>
  )
}
