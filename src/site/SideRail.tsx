import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'

const sections = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'activity', label: 'GitHub' },
  { id: 'blog', label: 'Posts' },
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'education', label: 'Education' },
]

function useActive() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])
  return active
}

function useClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })
      .format(new Date())
      .toUpperCase()
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 20_000)
    return () => clearInterval(t)
  }, [])
  return time
}

const jump = (id: string) => {
  if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' })
  else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function Status({ time }: { time: string }) {
  return (
    <div className="space-y-1.5 font-mono text-[0.66rem] text-fg-3">
      <p>
        Ahmedabad · <span className="tabular-nums text-fg-2">{time}</span>
      </p>
      <p className="flex items-center gap-2">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:hidden" />
          <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
        </span>
        Open to collaborations
      </p>
    </div>
  )
}

/** Where you are on the page, and where and when I am: a rail in the margin on laptops and wider,
 *  a small pill at the bottom on phones and tablets. */
export function SideRail() {
  return (
    <>
      <WideRail />
      <PocketRail />
    </>
  )
}

function WideRail() {
  const active = useActive()
  const time = useClock()
  const { scrollYProgress } = useScroll()
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    jump(id)
  }

  return (
    <aside
      aria-label="Page sections"
      className="fixed top-1/2 left-[max(1rem,calc(50%-20rem-13.5rem))] z-10 hidden w-36 -translate-y-1/2 lg:block xl:w-40"
    >
      <div className="relative pl-4">
        <span className="absolute top-1 bottom-1 left-0 w-px bg-line" />
        <motion.span style={{ scaleY: fill }} className="absolute top-1 bottom-1 left-0 w-px origin-top bg-fg-2" />
        <ul className="space-y-2">
          {sections.map((s, i) => {
            const on = active === s.id
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  className={`group flex items-baseline gap-2.5 font-mono text-[0.68rem] tracking-wide transition-colors ${on ? 'text-fg' : 'text-fg-3 hover:text-fg-2'}`}
                >
                  <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className={`transition-transform duration-300 ${on ? 'translate-x-1' : 'group-hover:translate-x-0.5'}`}>{s.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-10 pl-4">
        <Status time={time} />
      </div>
    </aside>
  )
}

function PocketRail() {
  const active = useActive()
  const time = useClock()
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useMotionValueEvent(scrollY, 'change', (y) => setShown(y > 240))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const i = Math.max(0, sections.findIndex((s) => s.id === active))
  const current = sections[i]

  return (
    <div className="lg:hidden">
      <AnimatePresence>
        {open && (
          <motion.button
            key="scrim"
            type="button"
            aria-label="Close sections"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-bg/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(shown || open) && (
          <motion.nav
            aria-label="Page sections"
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 w-[min(18rem,calc(100vw-2rem))] -translate-x-1/2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <AnimatePresence>
              {open && (
                <motion.div
                  key="list"
                  className="mb-2 overflow-hidden rounded-xl border border-line bg-bg/95 p-3 shadow-xl shadow-black/10 backdrop-blur-md"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                >
                  <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                    {sections.map((s, n) => (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false)
                            jump(s.id)
                          }}
                          className={`flex w-full items-baseline gap-2 rounded-md px-2 py-2 text-left font-mono text-[0.72rem] transition-colors ${active === s.id ? 'bg-panel text-fg' : 'text-fg-3 hover:text-fg-2'}`}
                        >
                          <span className="tabular-nums">{String(n + 1).padStart(2, '0')}</span>
                          {s.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 border-t border-line px-2 pt-3">
                    <Status time={time} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative flex h-10 w-full items-center gap-3 overflow-hidden rounded-full border border-line bg-bg/90 px-4 font-mono text-[0.72rem] shadow-lg shadow-black/10 backdrop-blur-md"
            >
              <span className="tabular-nums text-fg-3">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 text-left text-fg">{current.label}</span>
              <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
              <span className="text-fg-3">{open ? 'Close' : 'Sections'}</span>
              <motion.span style={{ scaleX: fill }} className="absolute right-4 bottom-0 left-4 h-px origin-left bg-fg-2" />
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
