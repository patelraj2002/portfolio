import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa6'
import { FileText, Mail } from 'lucide-react'
import { experience, profile } from '@/content'
import { useReduced } from '@/hooks/useReduced'

const B = ({ children }: { children: ReactNode }) => <strong className="font-medium text-fg">{children}</strong>

function Inline({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="inline-flex items-baseline gap-1 font-mono text-[0.92em] font-medium text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
    >
      <span className="translate-y-[0.12em] self-center">{icon}</span>
      {children}
    </a>
  )
}

function Roles() {
  const reduced = useReduced()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [reduced])
  return (
    <p className="eyebrow relative mt-3 h-5 overflow-hidden">
      <span className="sr-only">{profile.roles.join(', ')}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          aria-hidden
          className="absolute inset-0"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  )
}

export function Hero() {
  const now = experience.find((e) => e.current)
  const letters = profile.name.split('')
  return (
    <section id="top" className="pt-16 sm:pt-20">
      <motion.a
        href="#about"
        aria-label="About Raj"
        className="mb-5 inline-block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <picture>
          <source srcSet="./media/img/me/raj-avatar.webp" type="image/webp" />
          <img
            src="./media/img/me/raj-avatar.jpg"
            alt=""
            width={160}
            height={160}
            className="size-14 rounded-full border border-line object-cover"
          />
        </picture>
      </motion.a>
      <h1 className="font-serif text-[3.4rem] leading-[0.95] tracking-tight italic sm:text-[4.2rem]" aria-label={profile.name}>
        {letters.map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="inline-block whitespace-pre"
            initial={{ opacity: 0, y: '0.35em', filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.04 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {ch}
          </motion.span>
        ))}
      </h1>
      <Roles />

      <motion.div
        className="mt-7 space-y-4 text-[0.97rem] leading-7 text-fg-2"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p>
          AI Engineer with <B>2.5+ years</B> shipping production LLM systems. I've built a <B>multi-agent</B> HR
          assistant with 5 agents and 80+ tools at 95% intent accuracy, two production <B>voice agents</B> on LiveKit,
          and <B>RAG</B> over 50,000+ financial documents a month.
        </p>
        <p>
          I design agents for <B>reliability</B>: deterministic logic where correctness matters, LLMs where they add
          value, and regression tests on every change.
        </p>
        <p>
          I'm an {now?.role} at <B>{now?.org}</B> in <B>🇮🇳 Ahmedabad, India</B>, open to new collaborations. Reach me
          on <Inline href={profile.linkedin} icon={<FaLinkedin />}>LinkedIn</Inline>,{' '}
          <Inline href={profile.instagram} icon={<FaInstagram />}>IG</Inline>, and via{' '}
          <Inline href={`mailto:${profile.email}`} icon={<Mail className="size-[0.95em]" />}>email</Inline>, read my{' '}
          <Inline href={profile.resume} icon={<FileText className="size-[0.95em]" />}>resume</Inline>, or check out my
          code on <Inline href={profile.github} icon={<FaGithub />}>@patelraj2002</Inline>.
        </p>
      </motion.div>
    </section>
  )
}
