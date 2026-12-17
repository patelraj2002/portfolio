import { useSyncExternalStore } from 'react'
import { currentAccent, currentTheme } from '@/lib/look'

const subscribe = (cb: () => void) => {
  window.addEventListener('lookchange', cb)
  return () => window.removeEventListener('lookchange', cb)
}

/** The current accent and theme, as one string that changes when either does. */
export function useLook() {
  return useSyncExternalStore(subscribe, () => `${currentAccent()}:${currentTheme()}`, () => 'signal:light')
}
