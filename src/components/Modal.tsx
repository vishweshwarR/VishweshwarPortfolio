import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import './Modal.css'

interface ModalProps {
  className: string
  labelledBy: string
  onClose: () => void
  children: ReactNode
}

// Native modality makes the rest of the page inert. Keep Tab in the dialog
// even in browsers that otherwise move from the last control to the address bar.
function wrapTab(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab' || event.defaultPrevented) return

  const controls = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>(
      'a[href], button, input, select, textarea, summary, [tabindex]',
    ),
  ).filter(
    (el) =>
      el.tabIndex >= 0 &&
      !el.matches(':disabled') &&
      !el.closest('[inert]') &&
      el.getClientRects().length &&
      getComputedStyle(el).visibility === 'visible',
  )
  const first = controls[0]
  const last = controls[controls.length - 1]
  if (!first) return

  const edge = event.shiftKey ? first : last
  if (document.activeElement === edge || document.activeElement === event.currentTarget) {
    event.preventDefault()
    const next = event.shiftKey ? last : first
    next.focus()
  }
}

export function Modal({ className, labelledBy, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const backdropPress = useRef(false)

  useLayoutEffect(() => {
    const dialog = dialogRef.current!
    const previous = document.activeElement
    const root = document.documentElement
    const rootOverflow = root.style.overflow
    const bodyOverflow = document.body.style.overflow
    const initial = dialog.querySelector<HTMLElement>('[data-initial-focus]')

    root.style.overflow = 'hidden'
    // Keep the document as the sticky header's scroll container while locked.
    document.body.style.overflow = 'clip'
    if (initial) initial.autofocus = true
    dialog.showModal()
    if (initial && document.activeElement !== initial) initial.focus({ preventScroll: true })

    return () => {
      dialog.close()
      root.style.overflow = rootOverflow
      document.body.style.overflow = bodyOverflow
      if (previous instanceof HTMLElement && previous.isConnected) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={`portfolio-modal ${className}`}
      aria-labelledby={labelledBy}
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={wrapTab}
      onPointerDown={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        backdropPress.current = event.target === event.currentTarget && (
          event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom
        )
      }}
      onClick={(event) => {
        if (backdropPress.current && event.target === event.currentTarget) onClose()
        backdropPress.current = false
      }}
    >
      {children}
    </dialog>
  )
}
