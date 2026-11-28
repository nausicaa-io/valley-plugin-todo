import { React, api } from '../runtime'
import type { ReactElement } from 'react'
import { uiText } from '../localization'
import { Eye, EyeOff, PlugGlyph, SourceGlyph } from './icons'
import { getItemSources, onContributedTodos, setSourceHidden } from '../integrations/itemSources'

/**
 * The plugins that list items in To-Do (`todo.itemSource`, 28 Nov), each with an
 * eye that shows or hides its items in every list and in what To-Do sends to Calendar.
 */
function SourceChoices(): ReactElement {
  const sources = React.useSyncExternalStore(onContributedTodos, getItemSources, getItemSources)
  // The rows are the Priority filter's: the plugin's icon at the edge, its name, the eye at the end (28 Nov).
  return (
    <div className="todo-status-filter-menu">
      <div className="todo-table-menu-label">{uiText('todo.sources.title')}</div>
      <div className="todo-filter-divider" />
      {sources.length === 0 && <div className="todo-table-menu-label">{uiText('todo.sources.empty')}</div>}
      {sources.map((source) => {
        const label = uiText(source.hidden ? 'todo.sources.show' : 'todo.sources.hide', { p0: source.name })
        return (
          <button
            key={source.providerId}
            type="button"
            className="todo-status-filter-option"
            aria-pressed={!source.hidden}
            aria-label={label}
            title={source.description ? `${label} · ${source.description}` : label}
            onClick={() => setSourceHidden(source.owner, !source.hidden)}
          >
            <span className="todo-status-filter-check" aria-hidden="true" style={source.hidden ? { color: 'var(--text-tertiary)' } : undefined}>{source.hidden ? <EyeOff /> : <Eye />}</span>
            <span className="todo-status-filter-glyph"><SourceGlyph icon={source.icon} /></span>
            <span style={source.hidden ? { color: 'var(--text-secondary)' } : undefined}>{source.name}</span>
          </button>
        )
      })}
    </div>
  )
}

/** The header button: icon only, highlighted while a plugin is hidden. */
export function SourcesButton(): ReactElement {
  const sources = React.useSyncExternalStore(onContributedTodos, getItemSources, getItemSources)
  const label = uiText('todo.sources.title')
  return (
    <button
      type="button"
      className={`todo-page-appbar-btn${sources.some((source) => source.hidden) ? ' active' : ''}`}
      aria-label={label}
      title={label}
      onClick={(event) => void api.ui.openPopover(
        () => <SourceChoices />,
        { anchor: event.currentTarget, align: 'end', gap: 4 },
        { className: 'todo-status-filter-popover todo-compact-popover', ariaLabel: label, width: 220 }
      )}
    >
      <PlugGlyph />
    </button>
  )
}
