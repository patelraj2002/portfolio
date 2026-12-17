import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import ActionSearchBar from '@/components/kokonutui/action-search-bar'
import { nav } from '@/content'
import { useLook } from '@/hooks/useLook'
import { accents, applyAccent, applyTheme, currentAccent, currentTheme } from '@/lib/look'
import { closeIslandThen, flushIsland, scrollToSection, setIslandOpen } from '@/lib/island'
import { cn } from '@/lib/utils'
import { commands, runCommand } from './commands'

/** Which section is in the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(nav.findIndex((n) => n.id === e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const el of els) io.observe(el)
    return () => io.disconnect()
  }, [])
  return active
}

/**
 * The black pill at the top of the screen. It shows where you are, and opens
 * into navigation, search (⌘K), the accent colours and the light/dark switch.
 */
export function Island() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const look = useLook()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  const ref = useRef<HTMLDivElement>(null)
  const current = nav[Math.max(active, 0)]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') {
        // Let Escape close open search results first, then the menu.
        const t = e.target
        if (t instanceof HTMLElement && t.getAttribute('role') === 'combobox' && t.getAttribute('aria-expanded') === 'true') return
        setOpen(false)
      }
    }
    const onIsland = (e: Event) => setOpen(Boolean((e as CustomEvent).detail))
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    // Capture, so ⌘K always opens and closes the whole menu, even while the
    // search box inside it has focus.
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('island', onIsland)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('island', onIsland)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [])

  useEffect(() => {
    setIslandOpen(open)
    if (!open) return
    const t = setTimeout(() => ref.current?.querySelector<HTMLInputElement>('input')?.focus(), 260)
    return () => clearTimeout(t)
  }, [open])

  const dark = look.endsWith('dark')
  const accent = currentAccent()

  return (
    <div className="fixed top-3 left-1/2 z-[70] -translate-x-1/2" ref={ref}>
      <motion.div
        className="dark overflow-hidden bg-[#121211] text-[#efece5] shadow-[0_18px_50px_-18px_rgb(0_0_0/0.6)] ring-1 ring-white/10"
        layout
        style={{ borderRadius: open ? 26 : 999 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      >
        <motion.button
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu and search'}
          className="flex h-10 items-center gap-3 pr-2 pl-3.5 text-left"
          layout="position"
          onClick={() => setOpen((o) => !o)}
          type="button"
        >
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-ac opacity-60" />
            <span className="relative size-2 rounded-full bg-ac" />
          </span>
          <span className="font-mono text-[11px] text-white/45 tabular-nums">0{Math.max(active, 0)}</span>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              className="w-[5.5rem] font-serif text-[17px] italic"
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              key={current.id}
            >
              {current.label}
            </motion.span>
          </AnimatePresence>
          <span className="relative hidden h-[3px] w-14 overflow-hidden rounded-full bg-white/15 sm:block">
            <motion.span className="absolute inset-0 origin-left rounded-full bg-ac" style={{ scaleX: progress }} />
          </span>
          <kbd className="rounded-full bg-white/10 px-2 py-1 font-mono text-[10px] text-white/70">⌘K</kbd>
        </motion.button>

        <AnimatePresence onExitComplete={flushIsland}>
          {open && (
            <motion.div
              animate={{ opacity: 1, height: 'auto', filter: 'blur(0px)' }}
              className="w-[min(30rem,calc(100vw-1.5rem))]"
              exit={{ opacity: 0, height: 0, filter: 'blur(6px)' }}
              initial={{ opacity: 0, height: 0, filter: 'blur(6px)' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="max-h-[calc(100dvh-4.5rem)] space-y-4 overflow-y-auto overscroll-contain px-3 pt-1 pb-3">
                <nav className="grid grid-cols-3 gap-1" aria-label="Sections">
                  {nav.map((n, i) => (
                    <a
                      className={cn(
                        'flex items-baseline gap-2 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-white/10',
                        i === active && 'bg-white/10',
                      )}
                      href={`#${n.id}`}
                      key={n.id}
                      onClick={(e) => {
                        e.preventDefault()
                        closeIslandThen(() => scrollToSection(n.id))
                      }}
                    >
                      <span className="font-mono text-[10px] text-white/40">0{i}</span>
                      {n.label}
                    </a>
                  ))}
                </nav>
                <ActionSearchBar
                  className="max-w-none"
                  defaultRecent={['projects', 'copy-email']}
                  inline
                  items={commands}
                  label="Search the site"
                  onSelect={runCommand}
                  placeholder="Ask for a project, a section, a link…"
                />
                <div className="flex items-center justify-between gap-3 border-white/10 border-t pt-3">
                  <div className="flex items-center gap-2" role="radiogroup" aria-label="Accent colour">
                    {accents.map((a) => (
                      <button
                        aria-checked={accent === a.id}
                        aria-label={a.name}
                        className={cn(
                          'size-6 rounded-full ring-offset-2 ring-offset-[#121211] transition-transform hover:scale-110',
                          accent === a.id && 'ring-2 ring-white',
                        )}
                        key={a.id}
                        onClick={(e) => applyAccent(a.id, { x: e.clientX, y: e.clientY })}
                        role="radio"
                        style={{ background: a.color }}
                        type="button"
                      />
                    ))}
                  </div>
                  <button
                    className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider hover:bg-white/15"
                    onClick={(e) => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', { x: e.clientX, y: e.clientY })}
                    type="button"
                  >
                    {dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
                    {dark ? 'Paper' : 'Night'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
