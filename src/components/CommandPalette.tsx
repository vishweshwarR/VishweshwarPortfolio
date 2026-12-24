import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowDown, ArrowUpRight, BookOpen, Copy, Search, X, type LucideIcon } from 'lucide-react'
import { CONTACT_DATA, NAV_ITEMS, RESEARCH_DATA } from '../data/portfolio'
import { useCopyEmail } from '../hooks/useCopyEmail'
import { Modal } from './Modal'
import './CommandPalette.css'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

interface Command {
  icon: LucideIcon
  label: string
  hint: string
  keywords: string
  destination: string | null
}

const commands: Command[] = NAV_ITEMS.filter(({ href }) => href !== '#home').map(
  ({ href, label }) => ({
    icon: ArrowDown,
    destination: href,
    label: `Go to ${label}`,
    hint: 'Section',
    keywords: href === '#experience' ? 'jump internships tectzo taramsys' : 'jump',
  }),
)

if (CONTACT_DATA.email) {
  commands.push({
    icon: Copy,
    destination: null,
    label: 'Copy email',
    hint: CONTACT_DATA.email,
    keywords: 'mail contact clipboard',
  })
}

for (const profile of CONTACT_DATA.socials) {
  if (profile.url) {
    commands.push({
      icon: ArrowUpRight,
      destination: profile.url,
      label: `Open ${profile.label}`,
      hint: profile.handle ?? profile.url,
      keywords: 'profile external link',
    })
  }
}

const publication = RESEARCH_DATA[0]
if (publication?.paperUrl) {
  commands.push({
    icon: BookOpen,
    destination: publication.paperUrl,
    label: 'Open CABP paper on IEEE Xplore',
    hint: publication.conference,
    keywords: 'external research publication',
  })
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  return open ? <CommandSearch onClose={onClose} /> : null
}

function CommandSearch({ onClose }: Pick<CommandPaletteProps, 'onClose'>) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const { copy, status } = useCopyEmail(CONTACT_DATA.email)
  const listRef = useRef<HTMLUListElement>(null)
  const id = useId()
  const listId = `${id}-commands`
  const search = query.trim().toLowerCase()
  const results = commands.filter(({ label, hint, keywords }) =>
    `${label} ${hint} ${keywords}`.toLowerCase().includes(search),
  )
  const feedback = {
    copied: 'Email copied to clipboard.',
    error: 'Copy blocked. Select the email in Contact to copy it.',
    idle: results.length
      ? `${results.length} ${results.length === 1 ? 'command' : 'commands'}`
      : 'No matching commands.',
  }

  useEffect(() => {
    if (status !== 'copied') return
    const timer = window.setTimeout(onClose, 1200)
    return () => window.clearTimeout(timer)
  }, [onClose, status])

  function activate({ destination }: Command) {
    if (!destination) {
      void copy()
      return
    }

    onClose()
    if (destination.startsWith('#')) {
      // Wait until the dialog has restored focus and released the scroll lock.
      // Native fragment navigation respects the page's reduced-motion styles.
      requestAnimationFrame(() => window.location.assign(destination))
    } else {
      window.open(destination, '_blank', 'noopener,noreferrer')
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!results.length || event.nativeEvent.isComposing) return
    if (event.key === 'Enter') {
      event.preventDefault()
      activate(results[selected])
      return
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    const step = event.key === 'ArrowDown' ? 1 : -1
    const next = (selected + step + results.length) % results.length
    setSelected(next)
    listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <Modal className="cmd-dialog" onClose={onClose} labelledBy={id}>
      <div className="cmd-heading">
        <h2 id={id}>Quick access</h2>
        <button
          type="button"
          className="cmd-close-btn"
          onClick={onClose}
          aria-label="Close quick navigation"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="cmd-search">
        <Search size={18} aria-hidden="true" />
        <input
          data-initial-focus
          className="cmd-input"
          role="combobox"
          aria-label="Search navigation commands"
          aria-controls={listId}
          aria-expanded={results.length > 0}
          aria-autocomplete="list"
          aria-activedescendant={results.length ? `${listId}-${selected}` : undefined}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="Find a section or action"
          value={query}
          onKeyDown={onKeyDown}
          onChange={(event) => {
            setQuery(event.target.value)
            setSelected(0)
            if (listRef.current) listRef.current.scrollTop = 0
          }}
        />
      </div>
      <ul
        id={listId}
        className="cmd-results"
        ref={listRef}
        role="listbox"
        aria-label="Available actions"
        hidden={!results.length}
        tabIndex={-1}
      >
        {results.map((command, index) => {
          const { label, hint, icon: Icon } = command

          return (
            <li
              key={label}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={selected === index}
              className="cmd-item"
              onMouseMove={() => setSelected(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => activate(command)}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
              <span className="cmd-hint">{hint}</span>
            </li>
          )
        })}
      </ul>
      <div className="cmd-footer">
        <span role="status">{feedback[status]}</span>
        {status === 'idle' && (
          <span className="cmd-keys" aria-hidden="true">
            <kbd>↑↓</kbd> navigate <kbd>↵</kbd> select <kbd>Esc</kbd> close
          </span>
        )}
      </div>
    </Modal>
  )
}
