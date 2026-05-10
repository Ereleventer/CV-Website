import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Download, Mail, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import { buttonVariants } from '@/components/ui/button'
import { Typewriter } from '@/components/Typewriter'
import { profile } from '@/data/cv'
import { cn } from '@/lib/utils'

export function Hero() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      toast.success('Email copied', { description: profile.email })
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      toast.error('Could not copy email')
    }
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[80vh] flex-col justify-center pb-12 pt-24"
    >
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent"
      >
        Hello, I'm
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl"
      >
        {profile.name}.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-3 text-xl text-muted-foreground sm:text-2xl"
      >
        <Typewriter words={profile.roles} className="text-foreground" />
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
      >
        {profile.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8 flex flex-wrap items-center gap-3"
      >
        <a
          href="#contact"
          className={buttonVariants({ variant: 'accent', size: 'lg' })}
        >
          <Mail className="h-4 w-4" />
          Get in touch
        </a>
        <a
          href="/cv.pdf"
          download="Erel-Agassy-CV.pdf"
          className={buttonVariants({ variant: 'outline', size: 'lg' })}
        >
          <Download className="h-4 w-4" />
          Download CV
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'lg' }),
            'group text-muted-foreground',
          )}
          aria-label="Copy email to clipboard"
        >
          {copied ? (
            <Check className="h-4 w-4 text-accent" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          <span className="font-mono text-xs">{profile.email}</span>
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground"
      >
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" />
          {profile.location}
        </span>
        <span className="hidden text-muted-foreground/40 sm:inline">·</span>
        <span className="hidden items-center gap-1.5 sm:flex">
          Press{' '}
          <kbd className="rounded border border-border/80 bg-secondary/60 px-1.5 py-0.5 text-[10px] text-foreground">
            ?
          </kbd>{' '}
          for shortcuts
        </span>
      </motion.div>
    </section>
  )
}
