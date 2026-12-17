import { AtSign, Briefcase, FileText, FolderOpen, Hash, Mail, Moon, Palette, Phone, UserRound } from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import type { CommandItem } from '@/components/kokonutui/action-search-bar'
import { profile, projects } from '@/content'
import { closeIslandThen, scrollToSection } from '@/lib/island'
import { type AccentId, accents, applyAccent, applyTheme, currentTheme } from '@/lib/look'

export const commands: CommandItem[] = [
  { id: 'go-top', label: 'Index', group: 'Jump to', icon: <Hash />, keywords: ['home', 'top'] },
  { id: 'go-about', label: 'About', group: 'Jump to', icon: <UserRound />, keywords: ['bio', 'education', 'stack', 'skills'] },
  { id: 'go-work', label: 'Work', group: 'Jump to', icon: <FolderOpen />, keywords: ['projects', 'portfolio'] },
  { id: 'go-experience', label: 'Experience', group: 'Jump to', icon: <Briefcase />, keywords: ['career', 'jobs'] },
  { id: 'go-contact', label: 'Contact', group: 'Jump to', icon: <Mail />, keywords: ['email', 'hire'] },
  {
    id: 'projects',
    label: 'Open a project',
    group: 'Projects',
    icon: <FolderOpen />,
    placeholder: 'Which project?',
    children: projects.map((p, i) => ({ id: `project-${i}`, label: p.title, icon: <FolderOpen />, keywords: p.tags })),
  },
  { id: 'copy-email', label: 'Copy email address', group: 'Actions', icon: <AtSign />, keywords: ['mail'] },
  { id: 'theme', label: 'Switch light / dark', group: 'Actions', icon: <Moon />, keywords: ['theme', 'dark', 'light', 'mode'] },
  {
    id: 'accent',
    label: 'Change accent colour',
    group: 'Actions',
    icon: <Palette />,
    keywords: ['palette', 'colour', 'color', 'theme'],
    placeholder: 'Pick a colour…',
    children: accents.map((a) => ({
      id: `accent-${a.id}`,
      label: a.name,
      icon: <span className="size-3 rounded-full" style={{ background: a.color }} />,
    })),
  },
  { id: 'resume', label: 'View resume', group: 'Links', icon: <FileText />, keywords: ['cv', 'pdf', 'download'], href: profile.resume },
  { id: 'github', label: 'GitHub', group: 'Links', icon: <FaGithub />, href: profile.github },
  { id: 'linkedin', label: 'LinkedIn', group: 'Links', icon: <FaLinkedinIn />, href: profile.linkedin },
  { id: 'instagram', label: 'Instagram', group: 'Links', icon: <FaInstagram />, href: profile.instagram },
  { id: 'call', label: `Call ${profile.phone}`, group: 'Links', icon: <Phone />, keywords: ['phone'] },
]

export const openProject = (i: number) => window.dispatchEvent(new CustomEvent('open-project', { detail: i }))

export function runCommand(item: CommandItem) {
  const id = item.id
  if (item.href) {
    window.open(item.href, '_blank', 'noopener,noreferrer')
    closeIslandThen()
  } else if (id.startsWith('go-')) closeIslandThen(() => scrollToSection(id.slice(3)))
  else if (id.startsWith('project-')) closeIslandThen(() => openProject(Number(id.slice(8))))
  else if (id.startsWith('accent-')) {
    applyAccent(id.slice(7) as AccentId)
    closeIslandThen()
  } else if (id === 'theme') {
    applyTheme(currentTheme() === 'dark' ? 'light' : 'dark')
    closeIslandThen()
  } else if (id === 'copy-email') {
    navigator.clipboard?.writeText(profile.email).catch(() => {})
    closeIslandThen()
  } else if (id === 'call') {
    closeIslandThen(() => {
      window.location.href = profile.phoneHref
    })
  } else closeIslandThen()
}
