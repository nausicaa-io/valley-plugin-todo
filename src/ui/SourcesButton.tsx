import { React, api } from '../runtime'
import type { ReactElement } from 'react'
import { uiText } from '../localization'
import { Eye, EyeOff, PluginGlyph, SourceGlyph } from './icons'
import { getItemSources, onContributedTodos, setSourceHidden } from '../integrations/itemSources'
import { useShownView } from '../state/tabs'
import { pickSource } from './panel/PluginsNav'

/**
 * The plugins that list items in To-Do (`todo.itemSource`, 28 Nov). A row's
 * name shows only that plugin's items (the same again shows All, Shift adds
 * or removes it); its eye shows or hides the plugin's items in every list and
 * in what To-Do sends to Calendar. Rows are the Priority filter's: the
 * plugin's icon at the edge, its name, the eye at the end.
 */
function SourceChoices(): ReactElement {
  const sources = React.useSyncExternalStore(onContributedTodos, getItemSources, getItemSources)
  const view = useShownView()
  const selected = view.kind === 'sources' ? view.owners : []
  return (
    <div className="todo-status-filter-menu">
      <div className="todo-table-menu-label">{uiText('todo.sources.title')}</div>
      <div className="todo-filter-divider" />
      {sources.length === 0 && <div className="todo-table-menu-label">{uiText('todo.sources.empty')}</div>}
      {sources.map((source) => {
        const eye = uiText(source.hidden ? 'todo.sources.show' : 'todo.sources.hide', { p0: source.name })
        const active = selected.includes(source.owner)
        const only = uiText('todo.sources.only', { p0: source.name })
        return (
          <div key={source.providerId} className="todo-status-filter-option" style={source.hidden ? { color: 'var(--text-secondary)' } : undefined}>
            <button
              type="button"
              aria-pressed={active}
              aria-label={only}
              title={source.description ? `${only} · ${source.description}` : only}
              onClick={(event) => pickSource(view, source.owner, event)}
              style={{ gridColumn: '1 / 3', display: 'grid', gridTemplateColumns: '16px minmax(0, 1fr)', alignItems: 'center', gap: 8, padding: 0, border: 'none', background: 'none', color: active ? 'var(--accent-color)' : 'inherit', font: 'inherit', textAlign: 'left', cursor: 'pointer' }}
            >
              <span className="todo-status-filter-glyph"><SourceGlyph icon={source.icon} /></span>
              <span>{source.name}</span>
            </button>
            <button
              type="button"
              aria-pressed={!source.hidden}
              aria-label={eye}
              title={eye}
              onClick={() => setSourceHidden(source.owner, !source.hidden)}
              style={{ display: 'grid', placeItems: 'center', padding: 0, border: 'none', background: 'none', color: source.hidden ? 'var(--text-tertiary)' : 'var(--accent-color)', cursor: 'pointer' }}
            >
              {source.hidden ? <EyeOff /> : <Eye />}
            </button>
          </div>
        )
      })}
    </div>
  )
}

/** The header button, icon only: the page header (`todo-page-appbar-btn`) and the sidebar header (`todo-menu-btn`). Highlighted while a plugin is hidden or only plugins are shown. */
export function SourcesButton({ className = 'todo-page-appbar-btn' }: { className?: string }): ReactElement | null {
  const sources = React.useSyncExternalStore(onContributedTodos, getItemSources, getItemSources)
  const view = useShownView()
  const label = uiText('todo.sources.title')
  const active = view.kind === 'sources' || sources.some((source) => source.hidden)
  return (
    <button
      type="button"
      className={`${className}${active ? ' active' : ''}`}
      aria-label={label}
      title={label}
      onClick={(event) => void api.ui.openPopover(
        () => <SourceChoices />,
        { anchor: event.currentTarget, align: 'end', gap: 4 },
        { className: 'todo-status-filter-popover todo-compact-popover', ariaLabel: label, width: 220 }
      )}
    >
      <PluginGlyph />
    </button>
  )
}
