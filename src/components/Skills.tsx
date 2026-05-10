import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Section } from '@/components/Section'
import { skillGroups, type Skill } from '@/data/cv'

function SkillBar({ skill }: { skill: Skill }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="group">
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-foreground">{skill.name}</span>
        <span className="font-mono text-[10px] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
          {skill.level}%
        </span>
      </div>
      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-secondary/70">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.05 }}
          className="h-full rounded-full bg-gradient-to-r from-accent/80 to-accent"
        />
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="04 — Skills">
      <div className="grid gap-8 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-sm font-medium text-foreground">
              {group.title}
            </h3>
            {group.hasLevels ? (
              <div className="space-y-3">
                {(group.items as Skill[]).map((s) => (
                  <SkillBar key={s.name} skill={s} />
                ))}
              </div>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {(group.items as string[]).map((it) => (
                  <li
                    key={it}
                    className="rounded-md border border-border/70 bg-secondary/40 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}
