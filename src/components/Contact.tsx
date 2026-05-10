import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Mail, Phone, Send } from 'lucide-react'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { profile } from '@/data/cv'

export function Contact() {
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!name || !email || !message) {
      toast.error('Please fill in all fields.')
      return
    }

    setSubmitting(true)
    window.setTimeout(() => {
      toast.success("Thanks! I'll get back to you soon.", {
        description: `Message received from ${name}.`,
      })
      form.reset()
      setSubmitting(false)
    }, 600)
  }

  return (
    <Section id="contact" title="07 — Contact">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <h3 className="text-2xl font-medium tracking-tight text-foreground">
            Let's talk.
          </h3>
          <p className="mt-3 text-muted-foreground">
            Send a note about work, a role, or just to say hello.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phoneHref}`}
              className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Phone className="h-4 w-4" />
              {profile.phone}
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 md:col-span-3"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Jane Cohen" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="jane@example.com"
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="What's on your mind?"
              rows={5}
              required
            />
          </div>
          <Button type="submit" variant="accent" disabled={submitting}>
            <Send className="h-4 w-4" />
            {submitting ? 'Sending…' : 'Send message'}
          </Button>
        </form>
      </div>
    </Section>
  )
}
