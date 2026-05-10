import { Section } from '@/components/Section'
import { education } from '@/data/cv'

export function Education() {
  return (
    <Section id="education" title="03 — Education">
      <ul className="space-y-6">
        {education.map((e, i) => (
          <li
            key={i}
            className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/50 pb-4 last:border-b-0"
          >
            <div>
              <h3 className="text-base font-medium text-foreground">
                {e.degree}
              </h3>
              <p className="text-sm text-muted-foreground">{e.school}</p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {e.period}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
