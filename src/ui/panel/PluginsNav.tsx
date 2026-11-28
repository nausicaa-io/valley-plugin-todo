import { React } from '../../runtime'
import type { ReactElement } from 'react'
import { Eye, EyeOff, PluginGlyph, SourceGlyph } from '../icons'
import { useSectionCollapsed } from '../../state/groupStore'
import { getItemSources, onContributedTodos, setSourceHidden } from '../../integrations/itemSources'
import { DEFAULT_VIEW, type TodoView } from '../../model/views'
import { opensInNewTab, showView } from '../../state/tabs'
import { uiText } from '../../localization'
import { SectionFold } from './GroupsNav'

/**
 * The sidebar's Plugins section under Groups (28 Nov): every plugin that lists
 * items in To-Do (`todo.itemSource`), drawn like a group row with its icon, its
 * open items and an eye that hides or shows them everywhere (the same setting
 * as the page header's Plugins button, which also covers Calendar). A click
 * shows only that plugin's items; the same row again shows everything, and
 * Shift-click adds or removes exactly that plugin. Shown only while a plugin
 * provides items.
 */
/** A plugin picked in the sidebar section or a header's Plugins popover: only its items; the same again shows All; Shift adds or removes it; ⌘ opens it in a new tab. */
export function pickSource(view: TodoView, owner: string, event: { shiftKey: boolean; metaKey: boolean; ctrlKey: boolean; button?: number }): void {
  const selected = view.kind === 'sources' ? view.owners : []
  if (opensInNewTab(event)) { showView({ kind: 'sources', owners: [owner] }, true); return }
  if (event.shiftKey) {
    const owners = selected.includes(owner) ? selected.filter((entry) => entry !== owner) : [...selected, owner]
    showView(owners.length ? { kind: 'sources', owners } : DEFAULT_VIEW)
    return
  }
  showView(selected.length === 1 && selected[0] === owner ? DEFAULT_VIEW : { kind: 'sources', owners: [owner] })
}

export function PluginsNav({ view }: { view: TodoView }): ReactElement | null {
  const sources = React.useSyncExternalStore(onContributedTodos, getItemSources, getItemSources)
  const [folded, toggle] = useSectionCollapsed('pluginsSectionCollapsed')
  if (sources.length === 0) return null
  const title = uiText('todo.sources.title')
  const selected = view.kind === 'sources' ? view.owners : []
  const pick = (owner: string, event: React.MouseEvent): void => pickSource(view, owner, event)
  return (
    <div className="todo-navigation-groups todo-navigation-plugins">
      <div className="todo-navigation-groups-head">
        <span className="todo-navigation-groups-title"><PluginGlyph />{title}</span>
        <span className="todo-navigation-groups-tools">
          <SectionFold folded={folded} title={title} onToggle={toggle} />
        </span>
      </div>
      {!folded && sources.map((source) => {
        const active = selected.includes(source.owner)
        const eye = uiText(source.hidden ? 'todo.sources.show' : 'todo.sources.hide', { p0: source.name })
        return (
          <div key={source.providerId} className={`todo-group-nav-row${source.hidden ? ' is-hidden-source' : ''}`}>
            <button
              type="button"
              className={`todo-tree-row nested${active ? ' active' : ''}`}
              aria-pressed={active}
              title={source.description}
              onClick={(event) => pick(source.owner, event)}
              onAuxClick={(event) => {
                if (event.button !== 1) return
                event.preventDefault()
                showView({ kind: 'sources', owners: [source.owner] }, true)
              }}
            >
              <span className="todo-tree-icon"><SourceGlyph icon={source.icon} /></span>
              <span className="todo-tree-label">{source.name}</span>
              <span className="todo-tree-count">{source.open}</span>
            </button>
            <button
              type="button"
              className="todo-source-eye"
              aria-pressed={!source.hidden}
              aria-label={eye}
              title={eye}
              onClick={() => setSourceHidden(source.owner, !source.hidden)}
            >
              {source.hidden ? <EyeOff /> : <Eye />}
            </button>
          </div>
        )
      })}
    </div>
  )
}
