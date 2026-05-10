import { useEffect, useRef, useState } from 'react'

export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(true)

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarse || reduced) {
      setEnabled(false)
      return
    }

    let frame = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let visible = false

    function onMove(e: MouseEvent) {
      x = e.clientX
      y = e.clientY
      if (!visible) {
        visible = true
        if (ref.current) ref.current.style.opacity = '1'
      }
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          if (ref.current) {
            ref.current.style.setProperty('--spot-x', `${x}px`)
            ref.current.style.setProperty('--spot-y', `${y}px`)
          }
        })
      }
    }

    function onLeave() {
      visible = false
      if (ref.current) ref.current.style.opacity = '0'
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseout', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseout', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(600px circle at var(--spot-x, 50%) var(--spot-y, 50%), hsl(var(--accent) / 0.08), transparent 60%)',
      }}
    />
  )
}
