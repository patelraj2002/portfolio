export const accents = [
  { id: 'signal', name: 'Signal', color: '#f2490c' },
  { id: 'cobalt', name: 'Cobalt', color: '#1f4fff' },
  { id: 'magenta', name: 'Magenta', color: '#d1149b' },
  { id: 'forest', name: 'Forest', color: '#138a4a' },
  { id: 'violet', name: 'Violet', color: '#6a3cff' },
] as const

export type AccentId = (typeof accents)[number]['id']
export type Theme = 'light' | 'dark'

export const currentAccent = (): AccentId =>
  (accents.find((a) => a.id === document.documentElement.dataset.accent)?.id ?? 'signal') as AccentId

export const currentTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage can be unavailable */
  }
}

/** Runs a change as a circle that grows from (x, y), where the browser supports view transitions. */
function wipe(change: () => void, origin?: { x: number; y: number }) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
  if (!doc.startViewTransition || reduce) {
    change()
    return
  }
  const x = origin?.x ?? window.innerWidth / 2
  const y = origin?.y ?? window.innerHeight / 2
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  doc
    .startViewTransition(change)
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {})
}

export function applyAccent(id: AccentId, origin?: { x: number; y: number }) {
  wipe(() => {
    if (id === 'signal') delete document.documentElement.dataset.accent
    else document.documentElement.dataset.accent = id
    save('rc-accent', id)
    window.dispatchEvent(new CustomEvent('lookchange'))
  }, origin)
}

export function applyTheme(theme: Theme, origin?: { x: number; y: number }) {
  wipe(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f0f0e' : '#f3f1ec')
    save('rc-theme', theme)
    window.dispatchEvent(new CustomEvent('lookchange'))
  }, origin)
}
