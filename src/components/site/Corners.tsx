import { profile } from '@/content'
import { istTime, useNow } from '@/hooks/useClock'

/** Fixed corner marks: the monogram top-left, local time and availability top-right, and a soft blur under them. */
export function Corners() {
  const now = useNow()
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-20 backdrop-blur-md"
        style={{ maskImage: 'linear-gradient(to bottom, #000 30%, transparent)' }}
      />
      <a
        aria-label={`${profile.name}, back to top`}
        className="fixed top-4 left-4 z-[65] flex items-center gap-2 sm:left-6"
        href="#top"
      >
        <span className="font-serif text-3xl italic leading-none">rc</span>
        <span className="size-2 rounded-full bg-ac" />
        <span className="hidden font-mono text-[11px] text-ink-2 uppercase tracking-[0.16em] lg:block">{profile.name}</span>
      </a>
      <div className="fixed top-5 right-4 z-[65] hidden items-center gap-4 font-mono text-[11px] text-ink-2 uppercase tracking-[0.14em] md:flex sm:right-6">
        <span className="tabular-nums">IST {istTime(now)}</span>
        <span className="flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5">
          <span className="size-1.5 animate-pulse rounded-full bg-[#1fae5b]" />
          Open to collaborations
        </span>
      </div>
    </>
  )
}
