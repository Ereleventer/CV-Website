import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { profile } from '@/data/cv'

type Props = {
  onOpenCommand: () => void
  onOpenShortcuts: () => void
}

const sectionKeys: Record<string, string> = {
  h: 'top',
  a: 'about',
  x: 'experience',
  e: 'education',
  s: 'skills',
  m: 'military',
  v: 'volunteer',
  c: 'contact',
}

function isEditable(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false
  const tag = el.tagName
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    el.isContentEditable
  )
}

export function Shortcuts({ onOpenCommand, onOpenShortcuts }: Props) {
  const pendingG = useRef(false)
  const gTimeout = useRef<number | null>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (isEditable(e.target)) return

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenCommand()
        return
      }

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault()
        onOpenShortcuts()
        return
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return

      if (pendingG.current) {
        pendingG.current = false
        if (gTimeout.current) window.clearTimeout(gTimeout.current)
        const id = sectionKeys[e.key.toLowerCase()]
        if (id) {
          e.preventDefault()
          const el = document.getElementById(id)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        return
      }

      if (e.key.toLowerCase() === 'g') {
        pendingG.current = true
        if (gTimeout.current) window.clearTimeout(gTimeout.current)
        gTimeout.current = window.setTimeout(() => {
          pendingG.current = false
        }, 1200)
        return
      }

      if (e.key.toLowerCase() === 'c') {
        e.preventDefault()
        navigator.clipboard
          .writeText(profile.email)
          .then(() =>
            toast.success('Email copied', { description: profile.email }),
          )
          .catch(() => toast.error('Could not copy email'))
        return
      }

      if (e.key.toLowerCase() === 'd') {
        e.preventDefault()
        const a = document.createElement('a')
        a.href = '/cv.pdf'
        a.download = 'Erel-Agassy-CV.pdf'
        document.body.appendChild(a)
        a.click()
        a.remove()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (gTimeout.current) window.clearTimeout(gTimeout.current)
    }
  }, [onOpenCommand, onOpenShortcuts])

  return null
}
