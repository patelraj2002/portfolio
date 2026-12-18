import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa6'
import { profile } from '@/content'

const col = [
  {
    title: 'General',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'About', href: '#about' },
      { label: 'Blog', href: '#/blog' },
      { label: 'Projects', href: '#work' },
      { label: 'Experience', href: '#experience' },
      { label: 'Education', href: '#education' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Email', href: `mailto:${profile.email}` },
      { label: 'Call', href: profile.phoneHref },
      { label: 'LinkedIn', href: profile.linkedin },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Resume', href: profile.resume },
      { label: 'GitHub', href: profile.github },
    ],
  },
]

const social = [
  { label: 'GitHub', href: profile.github, icon: FaGithub },
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedin },
  { label: 'Instagram', href: profile.instagram, icon: FaInstagram },
]

const ext = (href: string) => (/^(https?:|\.?\/media)/.test(href) || href.includes('/media/') ? { target: '_blank', rel: 'noreferrer' } : {})

export function Footer() {
  return (
    <footer className="mt-28 border-t border-line">
      <div className="mx-auto grid max-w-[40rem] grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="col-span-2 sm:col-span-1">
          <a href="#top" className="text-[0.95rem] font-medium text-fg">
            {profile.name}
          </a>
          <p className="mt-2 text-[0.85rem] leading-6 text-fg-2">Notes and work from building AI agents, voice systems and RAG.</p>
          <div className="mt-4 flex gap-1">
            {social.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-8 place-items-center rounded-md text-fg-3 transition-colors hover:bg-panel hover:text-fg"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        {col.map((c) => (
          <div key={c.title}>
            <h3 className="eyebrow text-[0.66rem]">{c.title}</h3>
            <ul className="mt-3 space-y-2 text-[0.85rem]">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} {...ext(l.href)} className="text-fg-2 transition-colors hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="pb-10 text-center font-mono text-[0.7rem] tracking-wider text-fg-3">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  )
}
