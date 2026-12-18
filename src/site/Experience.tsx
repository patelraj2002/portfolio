import { certifications, education, experience } from '@/content'

const Row = ({ when, children }: { when: string; children: React.ReactNode }) => (
  <li className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[8.5rem_1fr] sm:gap-5">
    <span className="pt-0.5 font-mono text-[0.72rem] text-fg-3">{when}</span>
    <div>{children}</div>
  </li>
)

export function Experience() {
  return (
    <ol className="divide-y divide-line">
      {experience.map((e) => (
        <Row key={e.org} when={e.period}>
          <h3 className="flex flex-wrap items-center gap-2 text-[0.95rem] text-fg">
            {e.role} <span className="text-fg-3">·</span> {e.org}
            {e.current && (
              <span className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-px font-mono text-[0.62rem] tracking-wider text-fg-2 uppercase">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                Now
              </span>
            )}
          </h3>
          <p className="font-mono text-[0.7rem] text-fg-3">{e.place}</p>
          <ul className="mt-2 space-y-1.5 text-[0.85rem] leading-6 text-fg-2">
            {e.points.map((pt) => (
              <li key={pt} className="flex gap-2">
                <span className="mt-[0.75em] h-px w-3 shrink-0 bg-fg-3" />
                {pt}
              </li>
            ))}
          </ul>
        </Row>
      ))}
    </ol>
  )
}

export function Education() {
  return (
    <ol className="divide-y divide-line">
      {education.map((e) => (
        <Row key={e.degree} when={e.period}>
          <h3 className="text-[0.95rem] text-fg">{e.degree}</h3>
          <p className="mt-0.5 text-[0.85rem] text-fg-2">{e.school}</p>
        </Row>
      ))}
      <Row when="Certifications">
        <ul className="space-y-1 text-[0.85rem] leading-6 text-fg-2">
          {certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Row>
    </ol>
  )
}
