import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type Props = {
  id?: string
  title?: string
  className?: string
  children: React.ReactNode
}

export function Section({ id, title, className, children }: Props) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn('scroll-mt-24 py-16 sm:py-20', className)}
    >
      {title && (
        <h2 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {title}
        </h2>
      )}
      {children}
    </motion.section>
  )
}
