import { MotionConfig } from 'motion/react'
import { Corners } from '@/components/site/Corners'
import { Cursor } from '@/components/site/Cursor'
import { Island } from '@/components/site/Island'
import { Label } from '@/components/site/bits'
import { type TocItem, ZigzagToc } from '@/components/site/ZigzagToc'
import { projects } from '@/content'
import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Work } from '@/sections/Work'

const toc: TocItem[] = [
  { id: 'about', label: 'About', depth: 2 },
  { id: 'spec', label: 'Spec sheet', depth: 3 },
  { id: 'stack', label: 'Stack', depth: 3 },
  { id: 'work', label: 'Work', depth: 2 },
  ...projects.map((p, i) => ({ id: `project-${i + 1}`, label: p.title.split(':')[0], depth: 3 as const })),
  { id: 'experience', label: 'Experience', depth: 2 },
  { id: 'contact', label: 'Contact', depth: 2 },
]

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="sr-only z-[200] rounded-lg bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4" href="#about">
        Skip to content
      </a>
      <Corners />
      <Island />
      <Cursor />
      <main>
        <div className="relative mx-auto max-w-[1440px] border-line min-[1460px]:border-x">
          <Hero />
          <div className="relative border-line border-t lg:grid lg:grid-cols-[15rem_1fr]">
            <aside className="hidden border-line border-r lg:block">
              <div className="sticky top-24 p-6">
                <Label className="mb-5">On this page</Label>
                <ZigzagToc items={toc} />
              </div>
            </aside>
            <div className="min-w-0">
              <About />
              <Work />
              <Experience />
            </div>
          </div>
        </div>
        <Contact />
      </main>
    </MotionConfig>
  )
}
