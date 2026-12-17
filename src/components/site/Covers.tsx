import { motion } from 'motion/react'
import { Pipeline } from '@/components/site/Pipeline'
import type { Cover } from '@/content'
import { useReduced } from '@/hooks/useReduced'

// Drawn covers for projects shown without screenshots. Shapes and labels
// only: no names, figures or sample data.

const INDIGO = '#4F46E5'

/** The 48px picture on a project's row. */
export function CoverThumb({ cover }: { cover: Cover }) {
  if (cover === 'revenue')
    return (
      <svg aria-hidden className="size-full bg-[#141413]" viewBox="0 0 48 48">
        {Array.from({ length: 7 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed dots
          <g key={i}>
            <path d={`M10 ${9 + i * 5} C 20 ${9 + i * 5}, 20 24, 28 24`} fill="none" stroke="#efece5" strokeOpacity="0.35" strokeWidth="0.8" />
            <circle cx="9" cy={9 + i * 5} fill="var(--ac)" r="1.6" />
          </g>
        ))}
        <rect fill="var(--ac)" height="14" rx="3" width="12" x="28" y="17" />
      </svg>
    )
  if (cover === 'oryva')
    return (
      <svg aria-hidden className="size-full bg-[#fbfaf7]" viewBox="0 0 48 48">
        <circle cx="24" cy="24" fill="none" r="15" stroke="#151413" strokeOpacity="0.1" strokeWidth="3" />
        <circle cx="24" cy="24" fill="none" r="15" stroke="var(--ac)" strokeDasharray="70 100" strokeLinecap="round" strokeWidth="3" transform="rotate(-90 24 24)" />
        <text className="font-serif" fill="#151413" fontSize="20" fontStyle="italic" textAnchor="middle" x="24" y="31">
          O
        </text>
      </svg>
    )
  if (cover === 'hire')
    return (
      <svg aria-hidden className="size-full" style={{ background: INDIGO }} viewBox="0 0 48 48">
        {[6, 12, 20, 14, 24, 16, 10, 18, 8].map((h, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed bars
          <rect fill="#fff" fillOpacity={i === 4 ? 1 : 0.7} height={h} key={i} rx="1.2" width="2.4" x={8.6 + i * 3.6} y={24 - h / 2} />
        ))}
      </svg>
    )
  return (
    <svg aria-hidden className="size-full bg-[#141413]" viewBox="0 0 48 48">
      {[6, 12, 18].map((r) => (
        <circle cx="24" cy="24" fill="none" key={r} r={r} stroke="#fff" strokeOpacity="0.2" />
      ))}
      <g className="sweep" style={{ transformOrigin: '24px 24px' }}>
        <path d="M24 24 L24 5 A19 19 0 0 1 37 10 Z" fill={INDIGO} fillOpacity="0.7" />
      </g>
      <circle cx="31" cy="15" fill="var(--ac)" r="2" />
      <circle cx="17" cy="31" fill="#fff" r="1.5" />
    </svg>
  )
}

/** The big picture inside a project's dialog. */
export function CoverLarge({ cover }: { cover: Cover }) {
  if (cover === 'revenue')
    return (
      <div className="flex size-full items-center justify-center">
        <Pipeline className="w-full max-w-3xl" />
      </div>
    )
  if (cover === 'oryva') return <OryvaArt />
  if (cover === 'hire') return <HireArt />
  return <RadarArt />
}

function OryvaArt() {
  const reduced = useReduced()
  const zones = ['Accessories', 'Top', 'Bottom', 'Footwear']
  const notes = ['Colour', 'Fit', 'Style', 'Occasion', 'Quality']
  return (
    <div className="grid size-full place-items-center">
      <div className="w-full max-w-md rounded-[22px] bg-[#fbfaf7] p-6 text-[#151413] shadow-2xl">
        <p className="font-serif text-3xl">
          Dressed <em className="text-ac">with intent.</em>
        </p>
        <div className="mt-6 flex items-center gap-6">
          <svg aria-hidden className="size-28 shrink-0" viewBox="0 0 100 100">
            <circle cx="50" cy="50" fill="none" r="40" stroke="#151413" strokeOpacity="0.08" strokeWidth="8" />
            <motion.circle
              animate={{ pathLength: 0.8 }}
              cx="50"
              cy="50"
              fill="none"
              initial={{ pathLength: reduced ? 0.8 : 0 }}
              r="40"
              stroke="var(--ac)"
              strokeLinecap="round"
              strokeWidth="8"
              transform="rotate(-90 50 50)"
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
            <text className="font-mono" fill="#8d8980" fontSize="9" letterSpacing="1" textAnchor="middle" x="50" y="54">
              SCORE /100
            </text>
          </svg>
          <ul className="grid flex-1 grid-cols-2 gap-2">
            {zones.map((z, i) => (
              <motion.li
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-[#151413]/10 px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 }}
                key={z}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                {z}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {notes.map((n) => (
            <span className="rounded-full bg-[#151413]/[0.06] px-2.5 py-1 text-xs" key={n}>
              {n}
            </span>
          ))}
        </div>
        <p className="mt-5 border-[#151413]/10 border-t pt-4 font-hand text-2xl text-ac">one thing to fix first →</p>
      </div>
    </div>
  )
}

function HireArt() {
  const reduced = useReduced()
  const bars = 28
  const turns = [
    { who: 'AI interviewer', side: 'l' },
    { who: 'Candidate', side: 'r' },
    { who: 'AI interviewer', side: 'l' },
  ]
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
        {['Speech to text', 'LLM', 'Text to speech'].map((s, i) => (
          <span className="flex items-center gap-2" key={s}>
            <span className="rounded-full px-3 py-1.5" style={{ background: i === 1 ? 'var(--ac)' : 'rgb(255 255 255 / 0.08)' }}>
              {s}
            </span>
            {i < 2 && <span className="text-white/40">→</span>}
          </span>
        ))}
      </div>
      <div className="flex h-28 items-center gap-1.5" aria-hidden>
        {Array.from({ length: bars }, (_, i) => {
          const h = 18 + Math.abs(Math.sin(i * 1.7)) * 70
          return (
            <motion.span
              animate={reduced ? undefined : { scaleY: [0.35, 1, 0.5, 0.85, 0.35] }}
              className="block w-1.5 rounded-full"
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed bars
              key={i}
              style={{ height: h, background: i % 7 === 3 ? 'var(--ac)' : INDIGO, transformOrigin: 'center' }}
              transition={{ duration: 1.6, delay: i * 0.05, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            />
          )
        })}
      </div>
      <div className="w-full max-w-md space-y-2.5">
        {turns.map((t, i) => (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${t.side === 'r' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 10 }}
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed turns
            key={i}
            transition={{ delay: 0.3 + i * 0.35 }}
          >
            <div className={`w-3/5 rounded-2xl p-3 ${t.side === 'r' ? 'bg-white text-[#151413]' : 'bg-white/[0.07] ring-1 ring-white/10'}`}>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-60">{t.who}</p>
              <div className={`mt-2 h-1.5 w-5/6 rounded ${t.side === 'r' ? 'bg-[#151413]/40' : 'bg-white/40'}`} />
              <div className={`mt-1.5 h-1.5 w-1/2 rounded ${t.side === 'r' ? 'bg-[#151413]/15' : 'bg-white/15'}`} />
            </div>
          </motion.div>
        ))}
      </div>
      <p className="font-mono text-[10px] text-white/50 uppercase tracking-[0.14em]">Interruptions · turn-taking · multilingual</p>
    </div>
  )
}

function RadarArt() {
  const flags = ['Legal', 'Security', 'Payment', 'Compliance', 'Complaint']
  const spots = [
    [0.62, 0.22],
    [0.78, 0.55],
    [0.4, 0.74],
    [0.2, 0.45],
    [0.34, 0.2],
  ]
  return (
    <div className="grid size-full items-center gap-8 sm:grid-cols-[1.2fr_1fr]">
      <div className="relative mx-auto aspect-square w-full max-w-sm">
        <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 200 200">
          {[30, 60, 90].map((r) => (
            <circle cx="100" cy="100" fill="none" key={r} r={r} stroke="#fff" strokeOpacity="0.15" />
          ))}
          <path d="M100 10 V190 M10 100 H190" stroke="#fff" strokeOpacity="0.08" />
          <g className="sweep" style={{ transformOrigin: '100px 100px' }}>
            <defs>
              <linearGradient id="sw" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor={INDIGO} stopOpacity="0" />
                <stop offset="1" stopColor={INDIGO} stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path d="M100 100 L100 10 A90 90 0 0 1 163.6 36.4 Z" fill="url(#sw)" />
          </g>
        </svg>
        {flags.map((f, i) => (
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-2 py-0.5 font-mono text-[9px] text-[#151413] uppercase tracking-[0.1em]"
            key={f}
            style={{ left: `${spots[i][0] * 100}%`, top: `${spots[i][1] * 100}%` }}
          >
            <span className="mr-1 inline-block size-1.5 rounded-full bg-ac" />
            {f}
          </span>
        ))}
      </div>
      <div className="space-y-2.5">
        {['Urgent', 'Brief', 'Reply draft'].map((t, i) => (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-white/[0.06] p-3 ring-1 ring-white/10"
            initial={{ opacity: 0, y: 10 }}
            key={t}
            transition={{ delay: 0.2 + i * 0.12 }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: i === 0 ? 'var(--ac)' : 'rgb(255 255 255 / 0.6)' }}>
              {t}
            </p>
            <div className="mt-2 h-1.5 w-5/6 rounded bg-white/40" />
            <div className="mt-1.5 h-1.5 w-2/3 rounded bg-white/15" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
