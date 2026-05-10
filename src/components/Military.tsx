import { Section } from '@/components/Section'
import { military } from '@/data/cv'

export function Military() {
  return (
    <Section id="military" title="05 — Military Service">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-medium text-foreground">
          {military.role}
          <span className="text-muted-foreground"> · {military.unit}</span>
        </h3>
        <span className="font-mono text-xs text-muted-foreground">
          {military.period}
        </span>
      </div>
      <ul className="mt-4 space-y-2 text-muted-foreground">
        {military.bullets.map((b, i) => (
          <li key={i} className="flex gap-3 text-[0.95rem] leading-relaxed">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
