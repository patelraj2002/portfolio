import { Moon, Sun } from 'lucide-react'
import { istTime, useNow } from '@/hooks/useClock'
import { toggleTheme, useDark } from './theme'

export function Header({ onPalette }: { onPalette: () => void }) {
  const now = useNow()
  const dark = useDark()
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[40rem] items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <a href="#top" aria-label="Raj Chovatiya, back to top" className="font-serif text-xl leading-none italic">
            rc
          </a>
          <span className="font-mono text-[0.72rem] tracking-[0.14em] text-fg-3 tabular-nums">{istTime(now)} IST</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="mr-2 hidden font-mono text-[0.72rem] tracking-[0.14em] text-fg-3 sm:inline">INDIA</span>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid size-8 place-items-center rounded-md text-fg-3 transition-colors hover:bg-panel hover:text-fg"
          >
            {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </button>
          <button
            type="button"
            onClick={onPalette}
            aria-label="Open command palette, ⌘K"
            className="h-8 rounded-md px-2 font-mono text-[0.72rem] text-fg-3 transition-colors hover:bg-panel hover:text-fg"
          >
            ⌘K
          </button>
        </div>
      </div>
    </header>
  )
}
