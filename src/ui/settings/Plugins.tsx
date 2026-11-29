import { React, api } from '../../runtime'
import type { ReactElement } from 'react'
import { uiText } from '../../localization'
import { getItemSources, onContributedTodos, setSourceHidden } from '../../integrations/itemSources'

type PluginIdentity = { version: string; author?: string }

/** Each providing plugin's version and author, from the installed packages (29 Nov). */
function usePluginIdentities(): Record<string, PluginIdentity> {
  const [identities, setIdentities] = React.useState<Record<string, PluginIdentity>>({})
  React.useEffect(() => {
    let live = true
    void api.workspace.listPlugins().then((manifests) => {
      if (!live) return
      setIdentities(Object.fromEntries(manifests.map((manifest) => [manifest.id, { version: manifest.version, ...(manifest.author?.length ? { author: manifest.author.join(', ') } : {}) }])))
    }).catch(() => {})
    return () => { live = false }
  }, [])
  return identities
}

/**
 * Settings → To-Do → Plugins (29 Nov), drawn like Calendar's Plugins page: a
 * description, then one card per plugin that lists items in To-Do
 * (`todo.itemSource`). The switch is the same show/hide setting as the sidebar
 * Plugins section's eye and the page header's Plugins button
 * (`hiddenItemSources`), so a plugin switched off also leaves Calendar. The gear
 * opens that plugin's own settings.
 */
export function PluginsSettings(): ReactElement {
  const sources = React.useSyncExternalStore(onContributedTodos, getItemSources, getItemSources)
  const identities = usePluginIdentities()
  const { PluginCard, Section } = api.ui.settings
  return (
    <Section className="todo-plugins-settings">
      <div className="todo-plugins-intro"><p>{uiText('todo.plugins.description')}</p></div>
      {sources.length === 0 ? (
        <span className="settings-empty-text">{uiText('todo.plugins.empty')}</span>
      ) : (
        <div className="settings-plugin-list">
          {sources.map((source) => {
            const enabled = !source.hidden
            const identity = identities[source.owner]
            return (
              <PluginCard
                key={source.providerId}
                name={source.name}
                version={identity?.version ?? ''}
                versionLabel={uiText('todo.plugins.version')}
                author={identity?.author}
                authorLabel={uiText('todo.plugins.by')}
                description={source.description}
                enabled={enabled}
                onChange={(next) => setSourceHidden(source.owner, !next)}
                toggleLabel={uiText(enabled ? 'todo.plugins.disable' : 'todo.plugins.enable', { p0: source.name })}
                onConfigure={() => api.workspace.openSettings(`plugin:${source.owner}`)}
                configureLabel={uiText('todo.plugins.configure', { p0: source.name })}
              />
            )
          })}
        </div>
      )}
    </Section>
  )
}
