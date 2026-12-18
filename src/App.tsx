import { useEffect, useLayoutEffect, useState } from 'react'
import { motion } from 'motion/react'
import { projects, projectSlug, stack } from '@/content'
import { posts } from '@/posts'
import { Activity } from '@/site/Activity'
import { BlogIndex, PostList, PostPage } from '@/site/Blog'
import { Education, Experience } from '@/site/Experience'
import { Footer } from '@/site/Footer'
import { Header } from '@/site/Header'
import { Hero } from '@/site/Hero'
import { About } from '@/site/About'
import { Lightbox } from '@/site/Lightbox'
import { Palette } from '@/site/Palette'
import { ProjectPage } from '@/site/ProjectPage'
import { Projects } from '@/site/Projects'
import { blogHref, parse, useHash } from '@/site/route'
import { Section } from '@/site/Section'
import { SideRail } from '@/site/SideRail'

function Stack() {
  return (
    <div className="space-y-5">
      {stack.map((g, gi) => (
        <div key={g.group} className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-5">
          <h3 className="pt-1 font-mono text-[0.72rem] text-fg-3">{g.group}</h3>
          <ul className="flex flex-wrap gap-1.5">
            {g.items.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.05 + i * 0.03, duration: 0.4 }}
                className="rounded-md border border-line px-2 py-0.5 font-mono text-[0.72rem] text-fg-2 transition-colors hover:border-fg-3 hover:text-fg"
              >
                {s}
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Home() {
  return (
    <>
      <Hero />

      <Section id="about" label="About" margin="the part I care about most: it behaves the same tomorrow">
        <About />
      </Section>

      <Section id="activity" label="GitHub activity" note="A year of commits, day by day." margin="every square is a day of commits">
        <Activity />
      </Section>

      <Section
        id="blog"
        label="Latest posts"
        margin="notes from building agents, voice and RAG"
        action={
          <a href={blogHref} className="font-mono text-[0.72rem] text-fg-3 hover:text-fg">
            See all
          </a>
        }
      >
        <PostList limit={3} />
      </Section>

      <Section id="work" label="Selected projects" note="Open one for the full story and photos." margin="Oryva is mine, built away from office work">
        <Projects />
      </Section>

      <Section id="experience" label="Experience" note="Where I've worked." margin="2.5+ years shipping LLM systems">
        <Experience />
      </Section>

      <Section id="stack" label="Stack" note="What I build with.">
        <Stack />
      </Section>

      <Section id="education" label="Education">
        <Education />
      </Section>
    </>
  )
}

export default function App() {
  const [palette, setPalette] = useState(false)
  const hash = useHash()
  const route = parse(hash)
  const key = route.page === 'post' ? `post-${route.slug}` : route.page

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

  // A new page starts at the top; a "#section" link lands on its section once the home page is back.
  useLayoutEffect(() => {
    if (route.page !== 'home') window.scrollTo({ top: 0 })
    else {
      const id = hash.slice(1)
      if (id && id !== 'top') document.getElementById(id)?.scrollIntoView({ block: 'start' })
      else if (id === 'top') window.scrollTo({ top: 0 })
    }
    // Only when the page itself changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  useEffect(() => {
    const titles = { home: 'Raj Chovatiya · AI Engineer', blog: 'Blog · Raj Chovatiya' }
    document.title =
      route.page === 'post'
        ? `${posts.find((p) => p.slug === route.slug)?.title ?? 'Post'} · Raj Chovatiya`
        : route.page === 'project'
          ? `${projects.find((p) => projectSlug(p) === route.slug)?.title ?? 'Project'} · Raj Chovatiya`
          : titles[route.page]
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <a
        href="#work"
        className="sr-only z-50 rounded bg-fg px-3 py-2 text-bg focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <Header onPalette={() => setPalette(true)} />
      <main className="mx-auto max-w-[40rem] px-5" key={key}>
        {route.page === 'home' && <Home />}
        {route.page === 'blog' && <BlogIndex />}
        {route.page === 'post' && <PostPage slug={route.slug} />}
        {route.page === 'project' && <ProjectPage slug={route.slug} />}
      </main>
      {route.page === 'home' && <SideRail />}
      <Footer />
      <Palette open={palette} onClose={() => setPalette(false)} />
      <Lightbox />
    </>
  )
}
