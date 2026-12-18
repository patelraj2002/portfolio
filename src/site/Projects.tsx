import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { featuredCount, projects, projectSlug } from '@/content'
import { projectHref } from '@/site/route'

/** The project list: each row opens that project's own page with its full details and photos. */
export function Projects() {
  const [all, setAll] = useState(false)
  const shown = all ? projects : projects.slice(0, featuredCount)
  return (
    <>
      <ul className="divide-y divide-line border-b border-line">
        {shown.map((p) => (
          <li key={p.title}>
            <a href={projectHref(projectSlug(p))} className="group flex items-start gap-3 py-4">
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2 text-[0.95rem] text-fg">
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">{p.title}</span>
                  {p.kind && (
                    <span className="rounded-full border border-line px-2 py-px font-mono text-[0.6rem] tracking-wider text-fg-3 uppercase">
                      {p.kind}
                    </span>
                  )}
                </span>
                <span className="mt-1 line-clamp-2 block text-[0.82rem] leading-6 text-fg-2">{p.description}</span>
              </span>
              <span className="grid size-7 shrink-0 place-items-center rounded-md text-fg-3 transition-colors group-hover:bg-panel group-hover:text-fg">
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      {projects.length > featuredCount && (
        <button
          type="button"
          onClick={() => setAll((a) => !a)}
          className="mt-4 font-mono text-[0.72rem] text-fg-3 underline decoration-line underline-offset-4 transition-colors hover:text-fg"
        >
          {all ? 'Show fewer' : `See all ${projects.length} projects`}
        </button>
      )}
    </>
  )
}
