import { Section } from '@/components/Section'
import { experience } from '@/data/cv'

export function Experience() {
  return (
    <Section id="experience" title="02 — Experience">
      <ol className="relative space-y-10 border-l border-border/60 pl-6">
        {experience.map((job, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[29px] top-2 h-2 w-2 rounded-full bg-accent ring-4 ring-background" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-medium text-foreground">
                {job.role}
                <span className="text-muted-foreground"> · {job.company}</span>
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                {job.period}
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {job.bullets.map((b, j) => (
                <li key={j} className="flex gap-3 text-[0.95rem] leading-relaxed">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
