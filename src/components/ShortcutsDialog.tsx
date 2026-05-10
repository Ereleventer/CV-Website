import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const groups = [
  {
    title: 'General',
    items: [
      { keys: ['⌘', 'K'], label: 'Open command palette' },
      { keys: ['?'], label: 'Show this cheatsheet' },
      { keys: ['Esc'], label: 'Close dialogs' },
    ],
  },
  {
    title: 'Jump',
    items: [
      { keys: ['g', 'h'], label: 'Home (top)' },
      { keys: ['g', 'a'], label: 'About' },
      { keys: ['g', 'x'], label: 'Experience' },
      { keys: ['g', 'e'], label: 'Education' },
      { keys: ['g', 's'], label: 'Skills' },
      { keys: ['g', 'c'], label: 'Contact' },
    ],
  },
  {
    title: 'Actions',
    items: [
      { keys: ['c'], label: 'Copy email to clipboard' },
      { keys: ['d'], label: 'Download CV' },
    ],
  },
]

export function ShortcutsDialog({ open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-6">
        <DialogTitle className="text-base font-medium text-foreground">
          Keyboard shortcuts
        </DialogTitle>
        <DialogDescription className="mt-1 text-xs text-muted-foreground">
          Fast navigation for keyboard lovers.
        </DialogDescription>
        <div className="mt-5 space-y-5">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/80">
                {g.title}
              </h3>
              <ul className="space-y-1.5">
                {g.items.map((it) => (
                  <li
                    key={it.label}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">{it.label}</span>
                    <span className="flex items-center gap-1">
                      {it.keys.map((k, i) => (
                        <kbd
                          key={`${k}-${i}`}
                          className="rounded border border-border/80 bg-background/80 px-1.5 py-0.5 font-mono text-[11px] text-foreground"
                        >
                          {k}
                        </kbd>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
