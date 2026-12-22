import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Copy,
  Layers,
  Search,
  X,
} from 'lucide-react'
import { CONTACT_DATA, NAV_ITEMS, RESEARCH_DATA } from '../data/portfolio'
import './CommandPalette.css'

type CommandPayload =
  | { kind: 'scroll'; targetId: string }
  | { kind: 'copyEmail' }
  | { kind: 'external'; url: string }

interface CommandAction {
  id: string
  label: string
  hint: string
  icon: ReactNode
  keywords: string
  payload: CommandPayload
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 10)

    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus()
      }
    }
  }, [open])

  const resetAndClose = useCallback(() => {
    setQuery('')
    setSelectedIndex(0)
    setCopyState('idle')
    onClose()
  }, [onClose])

  useEffect(() => {
    if (copyState === 'idle') return
    const timer = window.setTimeout(() => {
      if (copyState === 'copied') resetAndClose()
      else setCopyState('idle')
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [copyState, resetAndClose])

  const executePayload = useCallback(
    async (payload: CommandPayload) => {
      switch (payload.kind) {
        case 'scroll': {
          resetAndClose()
          document
            .getElementById(payload.targetId)
            ?.scrollIntoView({ behavior: 'smooth' })
          break
        }
        case 'external': {
          window.open(payload.url, '_blank', 'noopener,noreferrer')
          resetAndClose()
          break
        }
        case 'copyEmail': {
          if (!CONTACT_DATA.email) return
          const ok = await copyTextSafe(CONTACT_DATA.email)
          setCopyState(ok ? 'copied' : 'error')
          break
        }
      }
    },
    [resetAndClose],
  )

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = [
      ...NAV_ITEMS.filter((item) => item.href !== '#home').map((item) => ({
        id: `nav-${item.href}`,
        label: `Go to ${item.label}`,
        hint: 'Section',
        icon: <Compass size={15} aria-hidden="true" />,
        keywords: `${item.label} section jump`,
        payload: {
          kind: 'scroll' as const,
          targetId: item.href.replace('#', ''),
        },
      })),
      {
        id: 'nav-experience',
        label: 'Go to Experience',
        hint: 'Section',
        icon: <Compass size={15} aria-hidden="true" />,
        keywords: 'experience internships tectzo taramsys',
        payload: { kind: 'scroll', targetId: 'experience' },
      },
    ]

    const ieeeUrl = RESEARCH_DATA[0]?.paperUrl

    const quickActions: CommandAction[] = [
      {
        id: 'action-copy-email',
        label:
          copyState === 'copied'
            ? 'Email copied to clipboard'
            : copyState === 'error'
              ? 'Copy blocked — click email in Contact'
              : `Copy email (${CONTACT_DATA.email ?? ''})`,
        hint: copyState === 'copied' ? 'Copied' : 'Clipboard',
        icon:
          copyState === 'copied' ? (
            <Check size={15} className="cmd-check-icon" aria-hidden="true" />
          ) : (
            <Copy size={15} aria-hidden="true" />
          ),
        keywords: 'copy email mail vishwaraghav01 contact',
        payload: { kind: 'copyEmail' },
      },
    ]

    const profileActions: CommandAction[] = [
      ...CONTACT_DATA.socials
        .filter((s): s is typeof s & { url: string } => Boolean(s.url))
        .map((social) => ({
          id: `profile-${social.label}`,
          label: `Open ${social.label}`,
          hint: social.handle ?? social.url,
          icon:
            social.label === 'LeetCode' ? (
              <Code2 size={15} aria-hidden="true" />
            ) : (
              <ArrowUpRight size={15} aria-hidden="true" />
            ),
          keywords: `${social.label} profile external link ${social.handle ?? ''}`,
          payload: { kind: 'external' as const, url: social.url },
        })),
      ...(ieeeUrl
        ? [
            {
              id: 'profile-ieee',
              label: 'Open CABP Paper on IEEE Xplore',
              hint: 'ICoSICS 2026',
              icon: <Layers size={15} aria-hidden="true" />,
              keywords: 'ieee xplore cabp research paper icosics',
              payload: { kind: 'external' as const, url: ieeeUrl },
            },
          ]
        : []),
    ]

    return [...navActions, ...quickActions, ...profileActions]
  }, [copyState])

  const filteredActions = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return actions
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(normalized) ||
        action.hint.toLowerCase().includes(normalized) ||
        action.keywords.toLowerCase().includes(normalized),
    )
  }, [actions, query])

  const safeIndex =
    filteredActions.length === 0
      ? 0
      : Math.min(selectedIndex, filteredActions.length - 1)

  useEffect(() => {
    if (!open) return
    optionRefs.current[safeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [open, safeIndex])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
        return
      }

      if (event.key === 'Escape') {
        event.preventDefault()
        resetAndClose()
        return
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setSelectedIndex((prev) =>
          filteredActions.length === 0 ? 0 : (prev + 1) % filteredActions.length,
        )
        return
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault()
        setSelectedIndex((prev) =>
          filteredActions.length === 0
            ? 0
            : (prev - 1 + filteredActions.length) % filteredActions.length,
        )
        return
      }

      // Only intercept Enter when focus is inside the search input so buttons behave natively.
      if (
        event.key === 'Enter' &&
        document.activeElement === inputRef.current &&
        filteredActions[safeIndex]
      ) {
        event.preventDefault()
        void executePayload(filteredActions[safeIndex].payload)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [executePayload, filteredActions, open, resetAndClose, safeIndex])

  if (!open) return null

  return (
    <div
      className="cmd-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose()
      }}
    >
      <div
        ref={dialogRef}
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation menu"
      >
        <div className="cmd-search-row">
          <Search size={16} className="cmd-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            placeholder="Jump to section or profile..."
            aria-label="Search navigation commands"
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={resetAndClose}
            aria-label="Close quick navigation"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <ul
          className="cmd-results"
          role="listbox"
          aria-label="Available actions"
        >
          {filteredActions.length === 0 ? (
            <li className="cmd-empty">No matching actions found.</li>
          ) : (
            filteredActions.map((action, index) => {
              const isSelected = index === safeIndex
              return (
                <li key={action.id} role="option" aria-selected={isSelected}>
                  <button
                    ref={(el) => {
                      optionRefs.current[index] = el
                    }}
                    type="button"
                    className={`cmd-item${isSelected ? ' is-selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => void executePayload(action.payload)}
                  >
                    <span className="cmd-item-left">
                      <span className="cmd-item-icon">{action.icon}</span>
                      <span className="cmd-item-label">{action.label}</span>
                    </span>
                    <span className="cmd-item-hint">{action.hint}</span>
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="cmd-footer">
          <span className="cmd-keys" aria-hidden="true">
            <kbd>↑↓</kbd> navigate · <kbd>↵</kbd> select · <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  )
}
