import { useEffect, useMemo, useState } from 'react'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { useActiveSection } from '@/hooks/useActiveSection'
import { profile } from '@/data/cv'
import { cn } from '@/lib/utils'

const links = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#education', id: 'education', label: 'Education' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

type Props = {
  onOpenCommand: () => void
}

export function Nav({ onOpenCommand }: Props) {
  const ids = useMemo(() => links.map((l) => l.id), [])
  const active = useActiveSection(ids)
  const [isMac, setIsMac] = useState(false)

  useEffect(() => {
    setIsMac(/mac/i.test(navigator.platform))
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-tight text-foreground transition-colors hover:text-accent"
        >
          EA.
        </a>
        <nav className="hidden sm:block">
          <ul className="flex items-center gap-5 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={cn(
                    'relative transition-colors hover:text-foreground',
                    active === l.id ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      'absolute -bottom-1 left-0 h-px w-full origin-left bg-accent transition-transform duration-300',
                      active === l.id ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2 rounded-md border border-border/70 bg-secondary/40 px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-border hover:text-foreground sm:inline-flex"
            aria-label="Open command palette"
          >
            <span>Quick nav</span>
            <kbd className="rounded border border-border/80 bg-background/80 px-1 text-[10px] leading-4">
              {isMac ? '⌘' : 'Ctrl'}
            </kbd>
            <kbd className="rounded border border-border/80 bg-background/80 px-1 text-[10px] leading-4">
              K
            </kbd>
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  )
}
