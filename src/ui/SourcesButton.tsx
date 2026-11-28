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
  return (
    <div className="todo-status-filter-menu todo-column-menu">
      <div className="todo-table-menu-label">{uiText('todo.sources.title')}</div>
      <div className="todo-filter-divider" />
      {sources.length === 0 && <div className="todo-table-menu-label">{uiText('todo.sources.empty')}</div>}
      {sources.map((source) => {
        const label = uiText(source.hidden ? 'todo.sources.show' : 'todo.sources.hide', { p0: source.name })
        return (
          <div key={source.providerId} className="todo-column-option" title={source.description}>
            <button
              type="button"
              className="todo-column-toggle"
              aria-pressed={!source.hidden}
              aria-label={label}
              title={label}
              onClick={() => setSourceHidden(source.owner, !source.hidden)}
            >
              <span className="todo-status-filter-check" aria-hidden="true"><SourceGlyph icon={source.icon} /></span>
              <span>{source.name}</span>
              <span className="todo-status-filter-check" aria-hidden="true">{source.hidden ? <EyeOff /> : <Eye />}</span>
            </button>
          </div>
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
