import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { profile } from '@/content'
import snapshot from '@/contributions.json'

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }

const USER = profile.github.replace(/\/$/, '').split('/').pop() ?? ''
const SOURCE = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Splits the days into week columns that start on Sunday, as GitHub draws them. */
function toWeeks(days: Day[]) {
  const weeks: (Day | null)[][] = []
  let week: (Day | null)[] = []
  const first = new Date(days[0].date + 'T00:00:00Z').getUTCDay()
  for (let i = 0; i < first; i++) week.push(null)
  for (const d of days) {
    week.push(d)
    if (week.length === 7) {
      weeks.push(week)
      week = []
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)])
  return weeks
}

export function Activity() {
  // Starts from a saved copy so the graph always shows, then swaps in live data when it loads.
  const [days, setDays] = useState<Day[] | null>(snapshot.contributions as Day[])

  useEffect(() => {
    const ctl = new AbortController()
    fetch(SOURCE, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: { contributions?: Day[] }) => {
        if (j.contributions?.length) setDays(j.contributions)
      })
      .catch(() => {
        /* keep the saved copy */
      })
    return () => ctl.abort()
  }, [])

  const weeks = useMemo(() => (days ? toWeeks(days) : []), [days])
  const total = days?.reduce((s, d) => s + d.count, 0) ?? 0
  const months = useMemo(() => {
    const out: { col: number; label: string }[] = []
    weeks.forEach((w, col) => {
      const d = w.find((x) => x && x.date.endsWith('-01')) ?? (col === 0 ? w.find(Boolean) : null)
      if (d) {
        const label = MONTHS[Number(d.date.slice(5, 7)) - 1]
        if (!out.length || col - out[out.length - 1].col > 2) out.push({ col, label })
      }
    })
    return out
  }, [weeks])

  if (!days)
    return (
      <p className="text-sm text-fg-3">
        The commit graph didn't load just now. It's always on{' '}
        <a href={profile.github} target="_blank" rel="noreferrer" className="text-fg underline underline-offset-4">
          GitHub
        </a>
        .
      </p>
    )

  return (
    <figure className="rounded-lg bg-panel p-4">
      <div className="overflow-x-auto pb-1 [scrollbar-width:thin]" dir="rtl">
        <div dir="ltr" className="inline-grid min-w-max grid-cols-[auto_1fr] gap-x-2 font-mono text-[0.66rem] text-fg-3">
          <span />
          <div className="relative h-4">
            {months.map((m) => (
              <span key={m.col} className="absolute top-0" style={{ left: `${m.col * 13}px` }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className="grid grid-rows-7 gap-[3px] pr-1 leading-[10px]">
            {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          <div className="flex gap-[3px]" role="img" aria-label={days ? `${total} GitHub contributions in the last year` : 'Loading GitHub activity'}>
            {(days ? weeks : Array.from({ length: 53 }, () => Array(7).fill(null))).map((w, c) => (
              <div key={c} className="grid grid-rows-7 gap-[3px]">
                {w.map((d: Day | null, r: number) => (
                  <motion.span
                    key={r}
                    title={d ? `${d.count} contribution${d.count === 1 ? '' : 's'} on ${fmt.format(new Date(d.date))}` : undefined}
                    className="size-[10px] rounded-[2px]"
                    style={{
                      background: d ? `var(--cell-${d.level})` : days ? 'transparent' : 'var(--cell-0)',
                    }}
                    initial={days ? { opacity: 0, scale: 0.4 } : false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Math.min(c * 0.012, 0.6), duration: 0.35 }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 flex items-center justify-between font-mono text-[0.66rem] text-fg-3">
        <span>{days ? `${total.toLocaleString('en-IN')} contributions in the last year` : 'Loading…'}</span>
        <span className="flex items-center gap-1">
          less
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="size-[10px] rounded-[2px]" style={{ background: `var(--cell-${l})` }} />
          ))}
          more
        </span>
      </figcaption>
    </figure>
  )
}
