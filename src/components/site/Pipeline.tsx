import { AnimatePresence, motion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { useReduced } from '@/hooks/useReduced'
import { cn } from '@/lib/utils'

// The shape of Revenue Agentic OS: seven agents feed one evidence pipeline,
// a deterministic engine scores it, and the same evidence always gives the
// same scores. Labels only, no data.
export const agents = [
  { name: 'White-space', what: 'finds untapped revenue opportunities' },
  { name: 'Migration triggers', what: 'spots migration and modernisation signals' },
  { name: 'Deal fit', what: 'checks deal fit and market match' },
  { name: 'Champion & risk', what: 'tracks champions and deal risk' },
  { name: 'Deal economics', what: 'works out ROI, win probability and scenarios' },
  { name: 'Next best action', what: 'picks the next step and routes it' },
  { name: 'Expansion', what: 'finds expansion and upsell openings' },
]
export const dimensions = ['Fit', 'Pain', 'Intent', 'Access', 'Deal Health', 'Confidence', 'Win Probability']

const W = 720
const H = 440
const y = (i: number) => 46 + i * 58
const MID = 220
const A = { x: 8, w: 168 }
const EV = { x: 236, w: 124 }
const EN = { x: 392, w: 124 }
const D = { x: 576, w: 136 }

const inPath = (i: number) => `M${A.x + A.w} ${y(i)} C ${A.x + A.w + 36} ${y(i)}, ${EV.x - 30} ${MID}, ${EV.x} ${MID}`
const outPath = (i: number) => `M${EN.x + EN.w} ${MID} C ${EN.x + EN.w + 30} ${MID}, ${D.x - 36} ${y(i)}, ${D.x} ${y(i)}`

/** An interactive drawing of the Revenue Agentic OS pipeline. Hover an agent to follow it; run it again to see the same scores come out. */
export function Pipeline({ className }: { className?: string }) {
  const reduced = useReduced()
  const [hot, setHot] = useState<number | null>(null)
  const [run, setRun] = useState(1)
  const caption =
    hot !== null ? `${agents[hot].name} agent ${agents[hot].what}.` : 'Hover an agent to follow its evidence.'

  return (
    <div className={cn('text-[#efece5]', className)}>
      <div className="-mx-2 overflow-x-auto px-2">
        <svg
          aria-label="Seven agents feed an evidence pipeline and a deterministic scoring engine, which scores Fit, Pain, Intent, Access, Deal Health, Confidence and Win Probability."
          className="w-full min-w-[620px]"
          key={run}
          role="img"
          viewBox={`0 0 ${W} ${H}`}
        >
          {/* Wires */}
          {agents.map((a, i) => (
            <motion.path
              animate={{ pathLength: 1 }}
              d={inPath(i)}
              fill="none"
              initial={{ pathLength: reduced ? 1 : 0 }}
              key={a.name}
              stroke={hot === i ? 'var(--ac)' : 'currentColor'}
              strokeOpacity={hot === null || hot === i ? 0.5 : 0.12}
              strokeWidth={hot === i ? 2 : 1.2}
              transition={{ delay: i * 0.06, duration: 0.7 }}
            />
          ))}
          <motion.path
            animate={{ pathLength: 1 }}
            d={`M${EV.x + EV.w} ${MID} L ${EN.x} ${MID}`}
            initial={{ pathLength: reduced ? 1 : 0 }}
            stroke="var(--ac)"
            strokeWidth="2"
            transition={{ delay: 0.6, duration: 0.4 }}
          />
          {dimensions.map((d, i) => (
            <motion.path
              animate={{ pathLength: 1 }}
              d={outPath(i)}
              fill="none"
              initial={{ pathLength: reduced ? 1 : 0 }}
              key={d}
              stroke="currentColor"
              strokeOpacity={hot === null ? 0.5 : 0.3}
              strokeWidth="1.2"
              transition={{ delay: 0.9 + i * 0.06, duration: 0.6 }}
            />
          ))}

          {/* Evidence moving through */}
          {!reduced &&
            agents.map((a, i) => (
              <circle fill={hot === i ? 'var(--ac)' : 'currentColor'} key={`p-${a.name}`} opacity={hot === null || hot === i ? 0.9 : 0.15} r="2.6">
                <animateMotion begin={`${1 + i * 0.37}s`} dur="2.6s" path={inPath(i)} repeatCount="indefinite" />
              </circle>
            ))}
          {!reduced &&
            dimensions.map((d, i) => (
              <circle fill="var(--ac)" key={`q-${d}`} r="2.6">
                <animateMotion begin={`${1.4 + i * 0.37}s`} dur="2.6s" path={outPath(i)} repeatCount="indefinite" />
              </circle>
            ))}

          {/* Agents */}
          {agents.map((a, i) => (
            // biome-ignore lint/a11y/noStaticElementInteractions: hover only adds a caption that is also in the list below
            <g
              className="cursor-default"
              key={`a-${a.name}`}
              onBlur={() => setHot(null)}
              onFocus={() => setHot(i)}
              onMouseEnter={() => setHot(i)}
              onMouseLeave={() => setHot(null)}
              tabIndex={0}
            >
              <rect
                fill={hot === i ? 'var(--ac)' : 'rgb(255 255 255 / 0.06)'}
                height="36"
                rx="18"
                stroke="rgb(255 255 255 / 0.16)"
                width={A.w}
                x={A.x}
                y={y(i) - 18}
              />
              <circle cx={A.x + 18} cy={y(i)} fill={hot === i ? '#fff' : 'var(--ac)'} r="4" />
              <text className="font-mono" fill="currentColor" fontSize="12" x={A.x + 32} y={y(i) + 4}>
                {a.name}
              </text>
            </g>
          ))}

          {/* Evidence pipeline */}
          <rect fill="rgb(255 255 255 / 0.06)" height="120" rx="16" stroke="rgb(255 255 255 / 0.2)" strokeDasharray="4 4" width={EV.w} x={EV.x} y={MID - 60} />
          <text className="font-mono" fill="currentColor" fillOpacity="0.5" fontSize="10" letterSpacing="1.5" textAnchor="middle" x={EV.x + EV.w / 2} y={MID - 32}>
            EVIDENCE
          </text>
          {['extract', 'cite', 'version'].map((t, i) => (
            <text className="font-serif" fill="currentColor" fontSize="17" fontStyle="italic" key={t} textAnchor="middle" x={EV.x + EV.w / 2} y={MID - 6 + i * 22}>
              {t}
            </text>
          ))}

          {/* Scoring engine */}
          <rect fill="var(--ac)" height="120" rx="16" width={EN.w} x={EN.x} y={MID - 60} />
          <text className="font-mono" fill="#fff" fillOpacity="0.7" fontSize="10" letterSpacing="1.5" textAnchor="middle" x={EN.x + EN.w / 2} y={MID - 32}>
            SCORING
          </text>
          <text className="font-serif" fill="#fff" fontSize="20" fontStyle="italic" textAnchor="middle" x={EN.x + EN.w / 2} y={MID + 2}>
            deterministic
          </text>
          <text className="font-mono" fill="#fff" fillOpacity="0.7" fontSize="10" textAnchor="middle" x={EN.x + EN.w / 2} y={MID + 30}>
            same in → same out
          </text>

          {/* Dimensions */}
          {dimensions.map((d, i) => (
            <motion.g animate={{ opacity: 1, x: 0 }} initial={{ opacity: reduced ? 1 : 0, x: reduced ? 0 : -8 }} key={`d-${d}`} transition={{ delay: 1.2 + i * 0.07 }}>
              <rect fill="rgb(255 255 255 / 0.95)" height="36" rx="10" width={D.w} x={D.x} y={y(i) - 18} />
              <text className="font-mono" fill="#151413" fontSize="12" x={D.x + 14} y={y(i) + 4}>
                {d}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="min-h-5 text-sm text-white/65">
          {caption}
        </p>
        <div className="flex items-center gap-3">
          <AnimatePresence>
            {run > 1 && (
              <motion.span
                animate={{ opacity: 1, y: 0 }}
                className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0, y: 6 }}
                key={run}
              >
                Run {run} · same scores ✓
              </motion.span>
            )}
          </AnimatePresence>
          <button
            className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] hover:bg-white/10"
            onClick={() => setRun((r) => r + 1)}
            type="button"
          >
            <RotateCcw className="size-3" /> Run again
          </button>
        </div>
      </div>
    </div>
  )
}
