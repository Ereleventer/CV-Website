import { useEffect, useState } from 'react'

type Props = {
  words: string[]
  typeSpeed?: number
  deleteSpeed?: number
  pause?: number
  className?: string
}

export function Typewriter({
  words,
  typeSpeed = 70,
  deleteSpeed = 40,
  pause = 1400,
  className,
}: Props) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState<'type' | 'hold' | 'delete'>('type')

  useEffect(() => {
    const current = words[index % words.length]
    let t: number

    if (phase === 'type') {
      if (text.length < current.length) {
        t = window.setTimeout(
          () => setText(current.slice(0, text.length + 1)),
          typeSpeed,
        )
      } else {
        t = window.setTimeout(() => setPhase('hold'), pause)
      }
    } else if (phase === 'hold') {
      t = window.setTimeout(() => setPhase('delete'), 0)
    } else {
      if (text.length > 0) {
        t = window.setTimeout(
          () => setText(current.slice(0, text.length - 1)),
          deleteSpeed,
        )
      } else {
        setIndex((i) => (i + 1) % words.length)
        t = window.setTimeout(() => setPhase('type'), 0)
      }
    }

    return () => window.clearTimeout(t)
  }, [text, phase, index, words, typeSpeed, deleteSpeed, pause])

  return (
    <span className={className}>
      {text}
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-pulse bg-current"
      />
    </span>
  )
}
