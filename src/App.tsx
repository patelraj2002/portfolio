import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { skills } from '@/content'
import { Activity } from '@/site/Activity'
import { Experience } from '@/site/Experience'
import { Footer } from '@/site/Footer'
import { Header } from '@/site/Header'
import { Hero } from '@/site/Hero'
import { Palette } from '@/site/Palette'
import { Projects } from '@/site/Projects'
import { Section } from '@/site/Section'

export default function App() {
  const [palette, setPalette] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Keep the page still behind the palette.
  useEffect(() => {
    document.documentElement.style.overflow = palette ? 'hidden' : ''
  }, [palette])

  return (
    <>
      <a
        href="#work"
        className="sr-only z-50 rounded bg-fg px-3 py-2 text-bg focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <Header onPalette={() => setPalette(true)} />
      <main className="mx-auto max-w-[40rem] px-5">
        <Hero />

        <Section id="activity" label="GitHub activity" note="A year of commits, day by day.">
          <Activity />
        </Section>

        <Section id="work" label="Selected projects" note="Open one to see how it works.">
          <Projects />
        </Section>

        <Section id="experience" label="Experience" note="Where I've worked.">
          <Experience />
        </Section>

        <Section id="stack" label="Stack" note="Tools I reach for most.">
          <ul className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className="rounded-md border border-line px-2.5 py-1 font-mono text-[0.75rem] text-fg-2 transition-colors hover:border-fg-3 hover:text-fg"
              >
                {s}
              </motion.li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
      <Palette open={palette} onClose={() => setPalette(false)} />
    </>
  )
}
