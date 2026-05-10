import { Section } from '@/components/Section'
import { about } from '@/data/cv'

export function About() {
  return (
    <Section id="about" title="01 — About">
      <p className="text-lg leading-relaxed text-muted-foreground">
        {about}
      </p>
    </Section>
  )
}
