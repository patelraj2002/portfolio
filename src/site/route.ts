import { useSyncExternalStore } from 'react'

export type Route = { page: 'home' } | { page: 'blog' } | { page: 'post'; slug: string }

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

/** Pages live under "#/", so plain "#work" style links still jump within the home page. */
export function parse(hash: string): Route {
  const m = hash.match(/^#\/blog(?:\/([\w-]+))?\/?$/)
  if (!m) return { page: 'home' }
  return m[1] ? { page: 'post', slug: m[1] } : { page: 'blog' }
}

export function useHash() {
  return useSyncExternalStore(subscribe, () => window.location.hash, () => '')
}

export const blogHref = '#/blog'
export const postHref = (slug: string) => `#/blog/${slug}`
