import { useSyncExternalStore } from 'react'

const root = () => document.documentElement

const subscribe = (cb: () => void) => {
  const o = new MutationObserver(cb)
  o.observe(root(), { attributes: true, attributeFilter: ['class'] })
  return () => o.disconnect()
}

/** True while the site is in dark mode. */
export function useDark() {
  return useSyncExternalStore(subscribe, () => root().classList.contains('dark'), () => false)
}

export function toggleTheme() {
  const apply = () => {
    const dark = root().classList.toggle('dark')
    try {
      localStorage.setItem('rc-theme', dark ? 'dark' : 'light')
    } catch {
      /* storage can be off; the switch still works for this visit */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0e0e0e' : '#f8f9fa')
  }
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (doc.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(apply)
  else apply()
}
