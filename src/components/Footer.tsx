import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/cv'

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          Back to top <ArrowUp className="h-3 w-3" />
        </a>
      </div>
    </footer>
  )
}
