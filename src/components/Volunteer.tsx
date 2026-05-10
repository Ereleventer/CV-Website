import { Section } from '@/components/Section'
import { volunteer } from '@/data/cv'

export function Volunteer() {
  return (
    <Section id="volunteer" title="06 — Volunteer & Leadership">
      <ul className="space-y-2 text-muted-foreground">
        {volunteer.map((v, i) => (
          <li key={i} className="flex gap-3 text-[0.95rem] leading-relaxed">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
            <span>{v}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
