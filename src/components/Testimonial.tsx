import { Quote } from 'lucide-react'
import { Section } from '@/components/Section'
import { testimonial } from '@/data/cv'

export function Testimonial() {
  return (
    <Section className="py-10">
      <figure className="relative rounded-xl border border-border/60 bg-card/40 p-8">
        <Quote
          className="absolute -top-3 left-6 h-8 w-8 rounded-full bg-background p-1.5 text-accent"
          aria-hidden
        />
        <blockquote className="text-lg italic leading-relaxed text-foreground/90">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="mt-5 flex items-center gap-3 font-mono text-xs text-muted-foreground">
          <span className="h-px w-6 bg-muted-foreground/50" />
          {testimonial.author}
          <span className="opacity-60">· {testimonial.context}</span>
        </figcaption>
      </figure>
    </Section>
  )
}
