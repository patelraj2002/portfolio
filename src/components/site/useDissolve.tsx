import { type RefObject, useCallback, useId, useRef, useState } from 'react'

/**
 * Breaks an element apart with an SVG displacement filter driven by two noise
 * layers, while it fades. Calls `onDone` when it has gone.
 */
export function useDissolve(ref: RefObject<HTMLElement | null>) {
  const id = useId().replace(/:/g, '')
  const filterId = `dissolve-${id}`
  const mapRef = useRef<SVGFEDisplacementMapElement>(null)
  const [seed, setSeed] = useState(0)
  const [active, setActive] = useState(false)

  const dissolve = useCallback(
    (onDone: () => void) => {
      const el = ref.current
      if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onDone()
        return
      }
      setSeed(Math.floor(Math.random() * 1000))
      setActive(true)
      requestAnimationFrame(() => {
        el.style.filter = `url(#${filterId})`
        const t0 = performance.now()
        const tick = (t: number) => {
          const p = Math.min((t - t0) / 650, 1)
          mapRef.current?.setAttribute('scale', String((1 - Math.cos((p * Math.PI) / 1.5)) * 300))
          el.style.opacity = String(1 - Math.max(0, (p - 0.3) / 0.7))
          if (p < 1) requestAnimationFrame(tick)
          else onDone()
        }
        requestAnimationFrame(tick)
      })
    },
    [ref, filterId],
  )

  const filter = active ? (
    <svg aria-hidden className="pointer-events-none absolute size-0" focusable="false">
      <filter colorInterpolationFilters="sRGB" height="400%" id={filterId} width="400%" x="-200%" y="-200%">
        <feTurbulence baseFrequency="0.015" numOctaves={1} result="big" seed={seed} type="fractalNoise" />
        <feComponentTransfer in="big" result="bigAdj">
          <feFuncR intercept={-0.4} slope={2} type="linear" />
          <feFuncG intercept={-0.4} slope={2} type="linear" />
        </feComponentTransfer>
        <feTurbulence baseFrequency="1" numOctaves={2} result="fine" seed={seed} type="fractalNoise" />
        <feMerge result="noise">
          <feMergeNode in="bigAdj" />
          <feMergeNode in="fine" />
        </feMerge>
        <feDisplacementMap in="SourceGraphic" in2="noise" ref={mapRef} scale={0} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  ) : null

  return { dissolve, filter }
}
