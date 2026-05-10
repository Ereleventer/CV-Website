import { useEffect, useState } from 'react'
import { toast } from 'sonner'

const CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export function Konami() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    let i = 0
    function onKey(e: KeyboardEvent) {
      const expected = CODE[i]
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === expected) {
        i += 1
        if (i === CODE.length) {
          i = 0
          setActive(true)
          toast.success('🎉 Konami unlocked', {
            description: 'Enjoy the rainbow. Hit Esc to calm it down.',
          })
        }
      } else {
        i = key === CODE[0] ? 1 : 0
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setActive(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keydown', onEsc)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keydown', onEsc)
    }
  }, [])

  if (!active) return null
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70] konami-overlay"
    />
  )
}
