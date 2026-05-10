import { useEffect, useState } from 'react'
import { Command } from 'cmdk'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { profile } from '@/data/cv'
import {
  ArrowRight,
  Download,
  Copy,
  Mail,
  Phone,
  Keyboard,
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Shield,
  HandHeart,
  MessageSquare,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onOpenShortcuts: () => void
}

const sections = [
  { id: 'top', label: 'Home', icon: ArrowRight },
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'military', label: 'Military Service', icon: Shield },
  { id: 'volunteer', label: 'Volunteer', icon: HandHeart },
  { id: 'contact', label: 'Contact', icon: MessageSquare },
]

export function CommandPalette({ open, onOpenChange, onOpenShortcuts }: Props) {
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (!open) setSearch('')
  }, [open])

  function go(id: string) {
    onOpenChange(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      toast.success('Email copied to clipboard', { description: profile.email })
    } catch {
      toast.error('Could not copy email')
    }
    onOpenChange(false)
  }

  function downloadCv() {
    onOpenChange(false)
    const a = document.createElement('a')
    a.href = '/cv.pdf'
    a.download = 'Erel-Agassy-CV.pdf'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  function openUrl(url: string) {
    onOpenChange(false)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[15%] max-w-xl overflow-hidden p-0">
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <DialogDescription className="sr-only">
          Quick navigation and actions
        </DialogDescription>
        <Command
          label="Command palette"
          className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.18em] [&_[cmdk-group-heading]]:text-muted-foreground/80"
        >
          <div className="flex items-center gap-2 border-b border-border/70 px-3">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <Command.Input
              value={search}
              onValueChange={setSearch}
              placeholder="Type a command or search…"
              className="h-11 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <kbd className="hidden rounded border border-border/80 bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
              Esc
            </kbd>
          </div>
          <Command.List className="max-h-[60vh] overflow-y-auto p-1">
            <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">
              No results.
            </Command.Empty>

            <Command.Group heading="Jump to">
              {sections.map((s) => (
                <CommandItem
                  key={s.id}
                  onSelect={() => go(s.id)}
                  icon={<s.icon className="h-4 w-4" />}
                  label={s.label}
                />
              ))}
            </Command.Group>

            <Command.Group heading="Actions">
              <CommandItem
                onSelect={copyEmail}
                icon={<Copy className="h-4 w-4" />}
                label="Copy email address"
                hint={profile.email}
              />
              <CommandItem
                onSelect={downloadCv}
                icon={<Download className="h-4 w-4" />}
                label="Download CV (PDF)"
              />
              <CommandItem
                onSelect={() => {
                  onOpenChange(false)
                  window.location.href = `mailto:${profile.email}`
                }}
                icon={<Mail className="h-4 w-4" />}
                label="Send email"
              />
              <CommandItem
                onSelect={() => {
                  onOpenChange(false)
                  window.location.href = `tel:${profile.phoneHref}`
                }}
                icon={<Phone className="h-4 w-4" />}
                label="Call"
                hint={profile.phone}
              />
              <CommandItem
                onSelect={() => {
                  onOpenChange(false)
                  onOpenShortcuts()
                }}
                icon={<Keyboard className="h-4 w-4" />}
                label="Show keyboard shortcuts"
                hint="?"
              />
            </Command.Group>

            <Command.Group heading="Links">
              <CommandItem
                onSelect={() => openUrl(profile.github)}
                icon={<GithubIcon className="h-4 w-4" />}
                label="Open GitHub"
              />
              <CommandItem
                onSelect={() => openUrl(profile.linkedin)}
                icon={<LinkedinIcon className="h-4 w-4" />}
                label="Open LinkedIn"
              />
            </Command.Group>
          </Command.List>
          <div className="flex items-center justify-between border-t border-border/60 px-3 py-2 font-mono text-[10px] text-muted-foreground">
            <span>
              <kbd className="rounded bg-secondary/60 px-1">↑</kbd>{' '}
              <kbd className="rounded bg-secondary/60 px-1">↓</kbd> to navigate
            </span>
            <span>
              <kbd className="rounded bg-secondary/60 px-1">↵</kbd> to select
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandItem({
  icon,
  label,
  hint,
  onSelect,
}: {
  icon: React.ReactNode
  label: string
  hint?: string
  onSelect: () => void
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground aria-selected:bg-secondary/60 aria-selected:text-foreground"
    >
      <span className="text-muted-foreground">{icon}</span>
      <span className="flex-1">{label}</span>
      {hint && (
        <span className="font-mono text-[11px] text-muted-foreground/70">
          {hint}
        </span>
      )}
    </Command.Item>
  )
}
