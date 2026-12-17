import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export type TocItem = { id: string; label: string; depth: 2 | 3 }

const offset = (d: number) => (d >= 3 ? 12 : 0)

/**
 * A table of contents whose guide line steps sideways where the nesting
 * changes. The highlight is a plain bar that slides and stretches over the
 * sections in view, seen only through a mask cut to the shape of that line,
 * so it follows the bends.
 */
export function ZigzagToc({ items }: { items: TocItem[] }) {
  const listRef = useRef<HTMLOListElement>(null)
  const [svg, setSvg] = useState<{ d: string; w: number; h: number } | null>(null)
  const [visible, setVisible] = useState<string[]>([])
  const [thumb, setThumb] = useState<[number, number]>([0, 0])

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const build = () => {
      const anchors = [...list.querySelectorAll<HTMLAnchorElement>('a[data-depth]')]
      const d: string[] = []
      anchors.forEach((a, i) => {
        const x = offset(Number(a.dataset.depth)) + 0.5
        const top = a.offsetTop + 5
        const bottom = a.offsetTop + a.offsetHeight - 5
        d.push(`${i === 0 ? 'M' : 'L'}${x} ${top}`, `L${x} ${bottom}`)
      })
      setSvg({ d: d.join(' '), w: 14, h: list.clientHeight })
    }
    build()
    const ro = new ResizeObserver(build)
    ro.observe(list)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    const seen = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target.id)
          else seen.delete(e.target.id)
        }
        setVisible(items.map((i) => i.id).filter((id) => seen.has(id)))
      },
      { rootMargin: '-25% 0px -45% 0px' },
    )
    for (const el of els) io.observe(el)
    return () => io.disconnect()
  }, [items])

  useLayoutEffect(() => {
    const list = listRef.current
    if (!(list && visible.length)) {
      setThumb([0, 0])
      return
    }
    // Only the deepest items in view, so a section and its open child light up together.
    const anchors = visible.map((id) => list.querySelector<HTMLAnchorElement>(`a[href="#${id}"]`)).filter(Boolean) as HTMLAnchorElement[]
    const top = Math.min(...anchors.map((a) => a.offsetTop))
    const bottom = Math.max(...anchors.map((a) => a.offsetTop + a.offsetHeight))
    setThumb([top, bottom - top])
  }, [visible])

  return (
    <nav aria-label="On this page" className="relative">
      <ol className="relative" ref={listRef}>
        {items.map((item, i) => {
          const prev = items[i - 1]
          const bend = prev && offset(prev.depth) !== offset(item.depth)
          const active = visible.includes(item.id)
          return (
            <li className="relative" key={item.id}>
              {bend && (
                <svg aria-hidden className="absolute -top-2 left-0 size-4 text-line" viewBox="0 0 16 16">
                  <line stroke="currentColor" strokeWidth="1" x1={offset(prev.depth) + 0.5} x2={offset(item.depth) + 0.5} y1="0" y2="16" />
                </svg>
              )}
              <span
                aria-hidden
                className={cn('absolute w-px bg-line', bend ? 'top-2 bottom-0' : 'inset-y-0')}
                style={{ left: offset(item.depth) }}
              />
              <a
                className={cn(
                  'block py-1.5 text-[13px] text-ink-3 transition-colors hover:text-ink',
                  item.depth === 3 ? 'pl-8' : 'pl-4',
                  active && 'text-ink',
                )}
                data-depth={item.depth}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ol>
      {svg && (
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0"
          style={{
            width: svg.w,
            height: svg.h,
            maskImage: `url("data:image/svg+xml,${encodeURIComponent(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svg.w} ${svg.h}"><path d="${svg.d}" stroke="black" stroke-width="2" fill="none"/></svg>`,
            )}")`,
            maskSize: '100% 100%',
          }}
        >
          <div
            className="bg-ac transition-all duration-500 ease-out-expo"
            style={{ marginTop: thumb[0], height: thumb[1] }}
          />
        </div>
      )}
    </nav>
  )
}
