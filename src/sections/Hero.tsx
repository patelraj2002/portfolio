import { animate, scrambleText, splitText, stagger } from 'animejs'
import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Cross, Label } from '@/components/site/bits'
import { Orb } from '@/components/site/Orb'
import { profile } from '@/content'
import { useReduced } from '@/hooks/useReduced'
import { Desk } from './Desk'

/** The name, set in two faces. Letters rise in on load and hop when the pointer crosses them. */
function Name() {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduced = useReduced()
  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const split = splitText(el, { chars: { wrap: 'clip' } })
    const a = animate(split.chars, {
      y: ['110%', '0%'],
      rotate: [8, 0],
      duration: 1100,
      delay: stagger(38, { start: 150 }),
      ease: 'outExpo',
    })
    const hop = (e: Event) => {
      const c = e.currentTarget as HTMLElement
      animate(c, { y: [{ to: '-14%', duration: 160, ease: 'outQuad' }, { to: '0%', duration: 520, ease: 'outElastic(1, .45)' }] })
    }
    for (const c of split.chars) c.addEventListener('pointerenter', hop)
    return () => {
      a.pause()
      for (const c of split.chars) c.removeEventListener('pointerenter', hop)
      split.revert()
    }
  }, [reduced])
  const [first, ...rest] = profile.name.split(' ')
  return (
    <h1 className="select-none leading-[0.82]" ref={ref}>
      <span className="block font-serif text-[clamp(4.5rem,13vw,12rem)] text-ac italic tracking-[-0.02em]">{first}</span>
      <span className="block font-semibold text-[clamp(3.6rem,10.4vw,9.6rem)] tracking-[-0.06em]">{rest.join(' ')}</span>
    </h1>
  )
}

/** Cycles through the roles with a scramble between each. */
function Roles() {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = useReduced()
  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    let i = 0
    const t = setInterval(() => {
      i = (i + 1) % profile.roles.length
      animate(el, { innerHTML: scrambleText({ text: profile.roles[i], chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ01_/' }), duration: 900 })
    }, 2800)
    return () => clearInterval(t)
  }, [reduced])
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5 font-mono text-[11px] text-ink-2 uppercase tracking-[0.14em]">
      <span className="text-ac">→</span>
      <span ref={ref}>{profile.roles[0]}</span>
    </span>
  )
}

export function Hero() {
  const [busy, setBusy] = useState(false)
  const fade = (d: number) => ({
    initial: { opacity: 0, y: 14, filter: 'blur(10px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { delay: d, duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  })
  return (
    <header className="relative" id="top">
      <div className="graph-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_40%,#000_30%,transparent_75%)]" />
      <div className="relative grid min-h-[92svh] pt-20 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-10 px-5 pt-10 pb-10 sm:px-10 lg:col-span-7 lg:pt-16">
          <motion.div className="flex flex-wrap items-center gap-3" {...fade(0.1)}>
            <Label>(00) Index</Label>
            <Roles />
          </motion.div>

          <div>
            <Name />
            <motion.p className="mt-8 max-w-2xl text-[clamp(1.35rem,2.4vw,2.1rem)] leading-[1.2] tracking-tight" {...fade(0.7)}>
              I build{' '}
              <span className="box-decoration-clone bg-ink px-1.5 text-paper">scalable AI systems</span> &{' '}
              <span className="font-serif text-[1.15em] italic">
                <span className="underline decoration-ac decoration-dotted decoration-2 underline-offset-[6px]">seamless</span>
                <sup className="ml-0.5 font-mono text-[0.45em] text-ac not-italic">1</sup>
              </span>{' '}
              digital experiences.
            </motion.p>
          </div>

          <motion.div className="space-y-8" {...fade(0.9)}>
            <div className="flex flex-wrap items-center gap-4">
              <a
                className="chrome inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium text-sm transition-transform active:scale-[0.97]"
                data-cursor="say hi"
                href={profile.linkedin}
                rel="noreferrer"
                target="_blank"
              >
                Let's Connect <ArrowUpRight className="size-4" />
              </a>
              <a
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-card/60 px-5 font-medium text-sm transition-colors hover:border-ink"
                data-cursor="read"
                href={profile.resume}
                rel="noreferrer"
                target="_blank"
              >
                <FileText className="size-4" /> Resume
              </a>
              <a className="group inline-flex h-12 items-center gap-2 px-2 font-medium text-sm" href="#work">
                <span className="border-ink border-b">See the work</span>
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
            <p className="max-w-lg border-line border-t pt-4 text-ink-3 text-sm leading-relaxed">
              <sup className="mr-1 font-mono text-ac">1</sup>
              {profile.subtitle}
            </p>
          </motion.div>
        </div>

        <div className="relative flex flex-col items-center justify-center gap-8 border-line px-5 py-14 lg:col-span-5 lg:border-l">
          <Cross className="-top-[7px] -left-[7px] hidden lg:block" />
          <Label className="absolute top-24 left-6 hidden lg:block">fig. 01</Label>
          <Label className="absolute right-6 bottom-6 hidden lg:block">hover · ⌘K</Label>
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="w-[min(78vw,22rem)]"
            initial={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.3, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Orb busy={busy} />
          </motion.div>
          <motion.button
            className="group flex h-14 w-[min(88vw,24rem)] items-center gap-3 rounded-2xl border border-line bg-card px-4 text-left shadow-[0_18px_40px_-22px_rgb(0_0_0/0.35)] transition-shadow hover:shadow-[0_22px_50px_-20px_var(--ac)]"
            data-cursor="search"
            onBlur={() => setBusy(false)}
            onClick={() => window.dispatchEvent(new CustomEvent('island', { detail: true }))}
            onFocus={() => setBusy(true)}
            onPointerEnter={() => setBusy(true)}
            onPointerLeave={() => setBusy(false)}
            type="button"
            {...fade(1.1)}
          >
            <span className="size-2 rounded-full bg-ac" />
            <span className="flex-1 text-ink-3 text-sm">
              Ask about my work<span className="animate-pulse text-ink">|</span>
            </span>
            <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] text-ink-3">⌘K</kbd>
          </motion.button>
        </div>
      </div>
      <Desk />
    </header>
  )
}
