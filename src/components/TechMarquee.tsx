import { techMarquee } from '@/data/cv'

export function TechMarquee() {
  const row = [...techMarquee, ...techMarquee]

  return (
    <div className="fade-mask relative overflow-hidden py-6">
      <div className="marquee flex w-max gap-3">
        {row.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="shrink-0 rounded-full border border-border/60 bg-card/40 px-3 py-1 font-mono text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
