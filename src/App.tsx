import { useState } from 'react'
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Stats } from '@/components/Stats'
import { TechMarquee } from '@/components/TechMarquee'
import { Experience } from '@/components/Experience'
import { Education } from '@/components/Education'
import { Skills } from '@/components/Skills'
import { Testimonial } from '@/components/Testimonial'
import { Military } from '@/components/Military'
import { Volunteer } from '@/components/Volunteer'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { Toaster } from '@/components/ui/sonner'
import { ScrollProgress } from '@/components/ScrollProgress'
import { CursorSpotlight } from '@/components/CursorSpotlight'
import { CommandPalette } from '@/components/CommandPalette'
import { ShortcutsDialog } from '@/components/ShortcutsDialog'
import { Shortcuts } from '@/components/Shortcuts'
import { Konami } from '@/components/Konami'

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <CursorSpotlight />
      <Konami />
      <Shortcuts
        onOpenCommand={() => setCommandOpen(true)}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />
      <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />

      <Nav onOpenCommand={() => setCommandOpen(true)} />
      <main className="relative z-10 mx-auto max-w-3xl px-6">
        <Hero />
        <TechMarquee />
        <About />
        <Stats />
        <Experience />
        <Education />
        <Skills />
        <Testimonial />
        <Military />
        <Volunteer />
        <Contact />
      </main>
      <div className="mx-auto max-w-3xl px-6">
        <Footer />
      </div>
      <Toaster />
    </div>
  )
}
