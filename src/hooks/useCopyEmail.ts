import { useEffect, useRef, useState } from 'react'

async function copyText(value: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    // Clipboard access may be denied even on secure pages.
  }

  const previous = document.activeElement
  const field = document.createElement('textarea')
  field.value = value
  field.readOnly = true
  field.style.cssText = 'position:fixed;inset:0;opacity:0;pointer-events:none'
  // A modal makes controls outside it inert, including a temporary text field.
  const container = previous?.closest('dialog[open]') ?? document.body
  try {
    container.append(field)
    field.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
    if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
  }
}

export function useCopyEmail(email: string | null) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<number | undefined>(undefined)
  const attempt = useRef(0)

  useEffect(() => () => {
    attempt.current++
    window.clearTimeout(timer.current)
  }, [])

  async function copy() {
    if (!email) return
    const current = ++attempt.current
    const copied = await copyText(email)
    if (current !== attempt.current) return
    window.clearTimeout(timer.current)
    setStatus(copied ? 'copied' : 'error')
    timer.current = window.setTimeout(() => setStatus('idle'), copied ? 2200 : 5000)
  }

  return { copy, status }
}
