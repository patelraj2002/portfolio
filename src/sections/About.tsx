import { motion, type MotionValue, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Heading, Label, Reveal, Section } from '@/components/site/bits'
import { about, careerSpans, education, experience, profile, skills } from '@/content'
import { istTime, useNow } from '@/hooks/useClock'

function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total
  const opacity = useTransform(progress, [start, start + 1.5 / total], [0.18, 1])
  return (
    <motion.span className="inline" style={{ opacity }}>
      {word}{' '}
    </motion.span>
  )
}

/** Words darken from pale to full ink as the paragraph scrolls past. */
function FillText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p className="text-[clamp(1.5rem,2.9vw,2.6rem)] leading-[1.15] tracking-tight" ref={ref}>
      {words.map((w, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: words can repeat
        <Word i={i} key={i} progress={scrollYProgress} total={words.length} word={w} />
      ))}
    </p>
  )
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 py-2.5">
      <dt className="shrink-0 font-mono text-[11px] text-ink-3 uppercase tracking-[0.14em]">{k}</dt>
      <span aria-hidden className="dotted-leader h-3 flex-1 opacity-60" />
      <dd className="text-right text-sm">{children}</dd>
    </div>
  )
}

/** Years, months and days since the first role began, with a running clock. */
function InIndustry() {
  const now = new Date(useNow())
  const first = careerSpans()[0]
  const s = new Date(2000 + Math.floor(first.start / 12), first.start % 12, 1)
  let y = now.getFullYear() - s.getFullYear()
  let m = now.getMonth() - s.getMonth()
  let d = now.getDate() - s.getDate()
  if (d < 0) {
    m -= 1
    d += new Date(now.getFullYear(), now.getMonth(), 0).getDate()
  }
  if (m < 0) {
    y -= 1
    m += 12
  }
  const p = (n: number) => String(n).padStart(2, '0')
  return (
    <span className="font-mono tabular-nums">
      {y}y {m}m {d}d {p(now.getHours())}:{p(now.getMinutes())}:{p(now.getSeconds())}
    </span>
  )
}

export function About() {
  const now = useNow()
  const current = experience.find((e) => e.current) ?? experience[0]
  const before = experience.filter((e) => e !== current).map((e) => e.org.split(' ')[0])
  return (
    <Section className="border-t-0 px-5 py-24 sm:px-10 sm:py-32" id="about">
      <Heading accent="AI Focus" index="01" kicker={about.kicker} title={about.title.replace(/AI Focus$/, '').trim()} />
      <FillText text={about.paragraphs[0]} />

      <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16" id="spec">
        <Reveal>
          <p className="font-serif text-[1.45rem] text-ink-2 leading-snug sm:text-[1.7rem]">{about.paragraphs[1]}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-[20px] border border-line bg-card/60 p-6">
            <Label className="mb-2">(01.1) Spec sheet</Label>
            <dl className="divide-y divide-line">
              <Row k="Role">{profile.roles[0]}</Row>
              <Row k="Now">{current.org}</Row>
              <Row k="Before">{before.join(' · ')}</Row>
              <Row k="Focus">AI · Software · Vibe Coding</Row>
              <Row k="Education">
                MCA, {education.school.split(', ').pop()}
              </Row>
              <Row k="In industry">
                <InIndustry />
              </Row>
              <Row k="Local time">
                <span className="font-mono tabular-nums">IST {istTime(now)}</span>
              </Row>
            </dl>
          </div>
        </Reveal>
      </div>

      <div className="mt-20" id="stack">
        <Label className="mb-6">(01.2) Stack · press a key</Label>
        <div className="flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <motion.button
              className="keycap group relative min-w-[5.5rem] rounded-xl px-4 pt-3 pb-5 text-left font-mono text-[13px] transition-[transform,box-shadow] duration-100 active:translate-y-[3px] active:shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_0_0_1px_var(--line),0_1px_0_0_var(--line)]"
              initial={{ opacity: 0, y: 14 }}
              key={s}
              transition={{ delay: i * 0.04 }}
              type="button"
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="absolute top-2 right-2.5 size-1.5 rounded-full bg-line transition-colors group-hover:bg-ac group-active:bg-ac" />
              {s}
            </motion.button>
          ))}
        </div>
      </div>
    </Section>
  )
}
