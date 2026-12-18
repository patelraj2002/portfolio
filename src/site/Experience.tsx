import { experience } from '@/content'

export function Experience() {
  return (
    <ol className="divide-y divide-line">
      {experience.map((e) => (
        <li key={e.org} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[8.5rem_1fr] sm:gap-5">
          <span className="pt-0.5 font-mono text-[0.72rem] text-fg-3">{e.period}</span>
          <div>
            <h3 className="flex flex-wrap items-center gap-2 text-[0.95rem] text-fg">
              {e.role} <span className="text-fg-3">·</span> {e.org}
              {e.current && (
                <span className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-px font-mono text-[0.62rem] tracking-wider text-fg-2 uppercase">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Now
                </span>
              )}
            </h3>
            <p className="mt-1 text-[0.85rem] leading-6 text-fg-2">{e.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
