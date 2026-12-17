/**
 * The top menu (the "island") closes with a short animation. Anything that
 * should happen after a pick in the menu, like scrolling to a section, waits
 * until that animation has finished, so the two never fight.
 */
let open = false
let pending: (() => void) | null = null
let fallback: number | undefined

export function setIslandOpen(next: boolean) {
  open = next
}

/** Run whatever was waiting for the menu to finish closing. */
export function flushIsland() {
  window.clearTimeout(fallback)
  const run = pending
  pending = null
  run?.()
}

/** Close the menu, then run `then` once it is out of the way. */
export function closeIslandThen(then?: () => void) {
  if (!open) {
    then?.()
    return
  }
  pending = then ?? null
  const focused = document.activeElement
  if (focused instanceof HTMLElement) focused.blur()
  window.dispatchEvent(new CustomEvent('island', { detail: false }))
  // In case the closing animation never reports back.
  window.clearTimeout(fallback)
  fallback = window.setTimeout(flushIsland, 700)
}

/** Scroll to a section of the page and keep its name in the address bar. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}
