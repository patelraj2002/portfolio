import { animate, splitText, stagger } from 'animejs'
import { useInView } from 'motion/react'
import { ArrowUp, Check, Copy, FileText, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import { Label, Section } from '@/components/site/bits'
import { contact, footerNote, nav, profile } from '@/content'
import { istTime, useNow } from '@/hooks/useClock'
import { useReduced } from '@/hooks/useReduced'

function Title() {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  const reduced = useReduced()
  useEffect(() => {
    const el = ref.current
    if (!(el && inView) || reduced) return
    const split = splitText(el, { words: { wrap: 'clip' } })
    const a = animate(split.words, { y: ['105%', '0%'], duration: 1100, delay: stagger(70), ease: 'outExpo' })
    return () => {
      a.pause()
    }
  }, [inView, reduced])
  return (
    <h2 className="font-serif text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.9] tracking-tight" ref={ref}>
      {contact.title} <em className="text-ac">{contact.titleAccent}</em>
    </h2>
  )
}

const socials = [
  { href: profile.github, label: 'GitHub', icon: FaGithub },
  { href: profile.linkedin, label: 'LinkedIn', icon: FaLinkedinIn },
  { href: profile.instagram, label: 'Instagram', icon: FaInstagram },
]

export function Contact() {
  const [copied, setCopied] = useState(false)
  const now = useNow()
  const copy = async () => {
    await navigator.clipboard?.writeText(profile.email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <Section className="overflow-hidden bg-paper text-ink" dark id="contact">
      {/* Slow colour pools under the grain. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70">
        <div className="mesh-a absolute -top-1/4 -left-1/4 size-[70vw] rounded-full bg-ac blur-[120px]" />
        <div className="mesh-b absolute top-1/4 -right-1/4 size-[55vw] rounded-full bg-ac-2 opacity-60 blur-[120px]" />
        <div className="mesh-c absolute -bottom-1/3 left-1/4 size-[50vw] rounded-full bg-ac-3 opacity-40 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(15_15_14/0.2),rgb(15_15_14/0.85)_75%)]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 pt-28 sm:px-10 sm:pt-36">
        <Label>(04) Contact</Label>
        <div className="mt-6">
          <Title />
        </div>
        <p className="mt-8 max-w-xl text-ink-2 text-lg leading-relaxed">{contact.text}</p>

        <a
          className="group mt-12 inline-block font-serif text-[clamp(1.8rem,5vw,4.5rem)] leading-none"
          data-cursor="write"
          href={`mailto:${profile.email}`}
        >
          {profile.email}
          <span className="block h-px origin-left scale-x-0 bg-ink transition-transform duration-500 group-hover:scale-x-100" />
        </a>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button className="chrome inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium text-sm transition-transform active:scale-[0.97]" onClick={copy} type="button">
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <a className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 text-sm hover:bg-white/5" href={profile.phoneHref}>
            <Phone className="size-4" /> {profile.phone}
          </a>
          <a className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 text-sm hover:bg-white/5" href={profile.resume} rel="noreferrer" target="_blank">
            <FileText className="size-4" /> View resume
          </a>
          {socials.map(({ href, label, icon: Icon }) => (
            <a aria-label={label} className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:bg-ac hover:text-white" href={href} key={label} rel="noreferrer" target="_blank">
              <Icon className="size-4" />
            </a>
          ))}
        </div>

        <footer className="mt-28 grid grid-cols-2 gap-8 border-line border-t pt-8 font-mono text-[11px] uppercase tracking-[0.14em] md:grid-cols-4">
          <div>
            <p className="mb-3 text-ink-3">1.0 Index</p>
            {nav.map((n) => (
              <a className="block py-1 hover:text-ac" href={`#${n.id}`} key={n.id}>
                {n.label}
              </a>
            ))}
          </div>
          <div>
            <p className="mb-3 text-ink-3">2.0 Follow</p>
            {socials.map((s) => (
              <a className="block py-1 hover:text-ac" href={s.href} key={s.label} rel="noreferrer" target="_blank">
                {s.label} ↗
              </a>
            ))}
            <a className="block py-1 hover:text-ac" href={profile.resume} rel="noreferrer" target="_blank">
              Resume ↗
            </a>
          </div>
          <div>
            <p className="mb-3 text-ink-3">3.0 Contact</p>
            <a className="block break-all py-1 normal-case tracking-normal hover:text-ac" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="block py-1 hover:text-ac" href={profile.phoneHref}>
              {profile.phone}
            </a>
          </div>
          <div>
            <p className="mb-3 text-ink-3">4.0 Local time</p>
            <p className="py-1 tabular-nums">IST {istTime(now)}</p>
            <a className="mt-3 inline-flex items-center gap-1.5 hover:text-ac" href="#top">
              Back to top <ArrowUp className="size-3" />
            </a>
          </div>
        </footer>
        <p className="mt-10 pb-4 text-ink-3 text-xs">
          © 2025 {profile.name}. {footerNote}
        </p>
      </div>
      <p aria-hidden className="relative -mb-[0.22em] select-none text-center font-serif text-[21vw] text-ink/[0.07] italic leading-none">
        raj chovatiya
      </p>
    </Section>
  )
}
