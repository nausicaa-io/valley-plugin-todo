import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import * as React from 'react'
import { afterEach, describe, expect, it } from 'vitest'
import type { ValleyPluginManifest } from '@valley/plugin-sdk/types'
import { createMockValleyApi } from './harness'
import config from '../config.json'
import { initRuntime } from '../src/runtime'
import { initLocalization } from '../src/localization'
import { Settings } from '../src/ui/Settings'
import { startItemSources } from '../src/integrations/itemSources'
import { TODO_ITEM_SOURCE_V1, type TodoItemSource } from '../src/integrations/todoItemSourceContract'

const manifest = { id: 'todo', indexState: 'scoped' as const, datasets: config.datasets as unknown as ValleyPluginManifest['datasets'], noteDocuments: config.noteDocuments }

afterEach(cleanup)

describe('Settings → To-Do → Plugins (29 Nov)', () => {
  it('is declared with Valley’s triangle Plugins glyph', () => {
    const section = config.settingsSections.find((entry) => entry.id === 'plugins')!
    expect(section.labelKey).toBe('todo.settings.section.plugins')
    expect(decodeURIComponent(section.icon)).toContain('M5.67 13.43L1 21.53L10.35 21.53Z')
  })

  it('shows the empty state, then a card per provider whose switch is the shared hide setting', async () => {
    const mock = createMockValleyApi({ manifest })
    const disposeRuntime = initRuntime(mock.api)
    initLocalization(mock.api)
    const stop = startItemSources()
    try {
      let rerender!: ReturnType<typeof render>['rerender']
      // The cards read the installed plugins' versions asynchronously.
      await act(async () => { rerender = render(<Settings section="plugins" />).rerender; await new Promise((resolve) => setTimeout(resolve, 30)) })
      expect(screen.getByText('No plugin lists items in To-Do.')).toBeTruthy()
      const source: TodoItemSource = {
        integration: { name: 'Cortex', description: 'Dated exercise weeks.' },
        list: async () => ({ items: [{ id: 'w1', title: 'Week 1', date: '2026-12-01' }], revision: '1' }),
        open: async () => true
      }
      const off = mock.api.interop.services.provide(TODO_ITEM_SOURCE_V1, source)
      await act(async () => { await new Promise((resolve) => setTimeout(resolve, 80)) })
      rerender(<Settings section="plugins" />)
      expect(screen.getByText('Choose which plugin items appear in To-Do. These sources add dated items from other plugins alongside your tasks.')).toBeTruthy()
      expect(screen.getByText('Cortex')).toBeTruthy()
      expect(screen.getByText('Dated exercise weeks.')).toBeTruthy()
      await act(async () => { fireEvent.click(screen.getByRole('switch', { name: 'Hide Cortex in To-Do' })); await new Promise((resolve) => setTimeout(resolve, 80)) })
      expect(mock.api.settings.get().hiddenItemSources).toEqual(['todo'])
      await act(async () => { fireEvent.click(screen.getByRole('switch', { name: 'Show Cortex in To-Do' })); await new Promise((resolve) => setTimeout(resolve, 80)) })
      expect(mock.api.settings.get().hiddenItemSources).toEqual([])
      await act(async () => { off(); await new Promise((resolve) => setTimeout(resolve, 80)) })
    } finally {
      cleanup()
      stop()
      disposeRuntime()
    }
  })
})
