import type { ValleyPluginManifest } from '@valley/plugin-sdk/types'
import { describe, expect, it } from 'vitest'
import { CALENDAR_ITEM_SOURCE_V2, type CalendarItemSourcePage } from '@valley/plugin-sdk'
import { createMockValleyApi } from './harness'
import config from '../config.json'
import { initRuntime } from '../src/runtime'
import { registerCalendarSource } from '../src/integrations/calendarSource'
import {
  contributedId,
  findContributed,
  getContributedTodos,
  getItemSources,
  isContributedId,
  openContributed,
  setContributedCompleted,
  setContributedSchedule,
  setSourceHidden,
  startItemSources,
  toContributedTodo
} from '../src/integrations/itemSources'
import { TODO_ITEM_SOURCE_REVISION_V1, TODO_ITEM_SOURCE_V1, type TodoItemSource, type TodoSourceItem, type TodoSourcePatch } from '../src/integrations/todoItemSourceContract'
import { rawAppend, rawDelete, callUpdateResult } from '../src/data/client'
import { appendTodo, deleteTodo, setTodoStatus, updateTodo } from '../src/data/undo'

const manifest = { id: 'todo', indexState: 'scoped' as const, datasets: config.datasets as unknown as ValleyPluginManifest['datasets'], noteDocuments: config.noteDocuments }
const ref = { owner: 'quiz', providerId: 'p1', name: 'Cortex' }
const settle = () => new Promise((resolve) => setTimeout(resolve, 60))

function fakeSource(items: TodoSourceItem[]) {
  const calls: { update: Array<[string, boolean]>; schedule: Array<[string, TodoSourcePatch]>; open: string[] } = { update: [], schedule: [], open: [] }
  const source: TodoItemSource = {
    integration: { name: 'Cortex', icon: { viewBox: '0 0 24 24', path: 'M0 0h24v24H0z' }, localized: { de: { name: 'Cortex DE' } } },
    list: async () => ({ items, revision: '1' }),
    update: async (id, patch) => {
      const item = items.find((entry) => entry.id === id)
      if (patch.date !== undefined) {
        calls.schedule.push([id, patch])
        // Like a Date column: a day only.
        if (!item || (item.schedule === 'date' && (patch.startTime || patch.endDate))) return false
        const { endDate: _e, startTime: _s, endTime: _t, ...rest } = item
        Object.assign(item, { ...rest, ...patch })
        if (!patch.endDate) delete item.endDate
        if (!patch.startTime) delete item.startTime
        if (!patch.endTime) delete item.endTime
        return true
      }
      calls.update.push([id, patch.completed!])
      if (!item) return false
      item.completed = patch.completed
      return true
    },
    open: async (id) => { calls.open.push(id); return items.some((entry) => entry.id === id) }
  }
  return { source, calls }
}

describe('todo.itemSource consumer', () => {
  it('turns a provider item into a read-only task row and drops invalid fields', () => {
    const todo = toContributedTodo({ id: 'a', title: '  Statik · Week 3 ', date: '2026-12-01', endDate: '2026-12-03', startTime: '14:00', endTime: '11:00', completed: false }, ref, true)
    expect(todo).toMatchObject({ id: 'ext:quiz:a', title: 'Statik · Week 3', dueDate: '2026-12-01', endDate: '2026-12-03', startTime: '14:00', endTime: '11:00', completed: false })
    expect(todo?.source).toMatchObject({ owner: 'quiz', itemId: 'a', completable: true })
    expect(toContributedTodo({ id: 'b', title: 'x', date: '2026-12-01', endDate: '2026-11-30', startTime: '25:00' }, ref, true)).toMatchObject({ id: 'ext:quiz:b' })
    const bad = toContributedTodo({ id: 'b', title: 'x', date: '2026-12-01', endDate: '2026-11-30', startTime: '25:00' }, ref, true)!
    expect(bad.endDate).toBeUndefined()
    expect(bad.startTime).toBeUndefined()
    // No `completed` from the provider: nothing to tick.
    expect(bad.source?.completable).toBe(false)
    expect(toContributedTodo({ id: 'c', title: 'x', date: '1.12.2026' }, ref, true)).toBeNull()
    expect(toContributedTodo({ id: 'd', title: ' ', date: '2026-12-01' }, ref, true)).toBeNull()
    expect(toContributedTodo({ id: 'e', title: 'x', date: '2026-12-01', completed: true, readOnly: true }, ref, true)?.source?.completable).toBe(false)
  })

  it('lists, hides, ticks and opens provider items, and forwards the visible ones to Calendar', async () => {
    const mock = createMockValleyApi({ manifest })
    const disposeRuntime = initRuntime(mock.api)
    const items: TodoSourceItem[] = [
      { id: 'w1', title: 'Statik · Week 1', date: '2026-12-01', completed: false },
      { id: 'w2', title: 'Statik · Week 2', date: '2026-12-08', startTime: '10:15', endTime: '12:00' },
      { id: 'w3', title: 'Statik · Week 3', date: '2027-01-04', endDate: '2027-01-06', startTime: '14:00', endTime: '11:00' }
    ]
    const { source, calls } = fakeSource(items)
    const offSource = mock.api.interop.services.provide(TODO_ITEM_SOURCE_V1, source)
    mock.api.interop.state.publish(TODO_ITEM_SOURCE_REVISION_V1, 1)
    const stop = startItemSources()
    const offCalendar = registerCalendarSource()
    try {
      await settle()
      expect(getContributedTodos().map((todo) => todo.id)).toEqual(['ext:todo:w1', 'ext:todo:w2', 'ext:todo:w3'])
      expect(getItemSources()).toMatchObject([{ owner: 'todo', name: 'Cortex', count: 3, hidden: false }])

      const calendar = mock.api.interop.services.providers(CALENDAR_ITEM_SOURCE_V2)[0]
      const listed = await calendar.invoke('list', [{ startDate: '2026-12-01', endDate: '2026-12-31', limit: 256 }])
      const page = listed.ok ? listed.value as CalendarItemSourcePage : null
      expect(page?.items.map((item) => item.id)).toEqual(['ext:todo:w1', 'ext:todo:w2'])
      expect(page?.items[0]).toMatchObject({ readOnly: true, completed: false })
      expect(page?.items[0].icon).toMatch(/^data:image\/svg\+xml/)
      expect(page?.items[0].documentRef).toBeUndefined()

      // Ticking goes through the provider, never the task writer.
      expect(await setContributedCompleted('ext:todo:w1', true)).toBe(true)
      expect(calls.update).toEqual([['w1', true]])
      expect(findContributed('ext:todo:w1')?.completed).toBe(true)
      // An item without a done state cannot be ticked.
      expect(await setContributedCompleted('ext:todo:w2', true)).toBe(false)
      expect(await calendar.invoke('update', ['ext:todo:w1', { completed: false }])).toMatchObject({ ok: true, value: true })
      expect(await calendar.invoke('update', ['ext:todo:w1', { title: 'renamed' }])).toMatchObject({ ok: true, value: false })
      expect(await calendar.invoke('remove', ['ext:todo:w1'])).toMatchObject({ ok: true, value: false })

      expect(await openContributed('ext:todo:w3')).toBe(true)
      expect(calls.open).toEqual(['w3'])

      setSourceHidden('todo', true)
      expect(getContributedTodos()).toEqual([])
      expect(getItemSources()[0].hidden).toBe(true)
      const hidden = await calendar.invoke('list', [{ startDate: '2026-12-01', endDate: '2026-12-31', limit: 256 }])
      expect(hidden.ok && (hidden.value as CalendarItemSourcePage).items).toEqual([])
      setSourceHidden('todo', false)
      expect(getContributedTodos()).toHaveLength(3)
    } finally {
      offCalendar()
      stop()
      offSource()
      disposeRuntime()
    }
  })

  it('never lets a listed item reach the task writer', async () => {
    const mock = createMockValleyApi({ manifest })
    const disposeRuntime = initRuntime(mock.api)
    try {
      const todo = toContributedTodo({ id: 'w1', title: 'Week 1', date: '2026-12-01', completed: false }, ref, true)!
      expect(isContributedId(todo.id)).toBe(true)
      expect(contributedId('quiz', 'w1')).toBe(todo.id)
      expect(await rawAppend(todo)).toBe(false)
      expect(await callUpdateResult(todo.id, todo)).toBeNull()
      expect(await rawDelete(todo.id)).toBe(false)
      expect(await appendTodo(todo)).toBe(false)
      expect(await updateTodo(todo.id, { ...todo, title: 'x' })).toBe(false)
      expect(await deleteTodo(todo.id)).toBe(false)
      expect(await setTodoStatus(todo.id, 'completed')).toBe(false)
      expect(await mock.api.data.dataset('todo.tasks').query({})).toMatchObject({ rows: [] })
    } finally {
      disposeRuntime()
    }
  })
})

describe('moving a listed item (todo.itemSource 1.1.0)', () => {
  it('keeps `schedule` only from a provider that can update', () => {
    expect(toContributedTodo({ id: 'a', title: 'x', date: '2026-12-01', schedule: 'range' }, ref, true)?.source?.schedule).toBe('range')
    expect(toContributedTodo({ id: 'a', title: 'x', date: '2026-12-01', schedule: 'range' }, ref, false)?.source?.schedule).toBeUndefined()
    expect(toContributedTodo({ id: 'a', title: 'x', date: '2026-12-01', schedule: 'week' as never }, ref, true)?.source?.schedule).toBeUndefined()
  })

  it('routes Calendar moves to the provider, shows them at once and reverts a refusal; Open in To-Do reveals the row', async () => {
    const mock = createMockValleyApi({ manifest })
    const disposeRuntime = initRuntime(mock.api)
    const items: TodoSourceItem[] = [
      { id: 'd1', title: 'Kolloquium · Week 1', date: '2026-12-01', completed: false, schedule: 'date' },
      { id: 'r1', title: 'Schnellübung · Week 2', date: '2026-12-08', startTime: '09:00', endDate: '2026-12-10', endTime: '12:00', schedule: 'range' },
      { id: 'f1', title: 'Fixed', date: '2026-12-09' }
    ]
    const { source, calls } = fakeSource(items)
    const offSource = mock.api.interop.services.provide(TODO_ITEM_SOURCE_V1, source)
    const stop = startItemSources()
    const offCalendar = registerCalendarSource()
    try {
      await settle()
      const calendar = mock.api.interop.services.providers(CALENDAR_ITEM_SOURCE_V2)[0]
      const listed = await calendar.invoke('list', [{ startDate: '2026-12-01', endDate: '2026-12-31', limit: 256 }])
      const page = listed.ok ? listed.value as CalendarItemSourcePage : null
      expect(page?.items.map((item) => [item.id, item.readOnly])).toEqual([['ext:todo:d1', false], ['ext:todo:r1', false], ['ext:todo:f1', true]])
      // Calendar learns which times each can store: a day, or a start and end (29 Nov).
      expect(page?.items.map((item) => (item as { editableTimes?: string }).editableTimes)).toEqual(['day', 'range', undefined])

      // A span dragged two days on: both ends move.
      expect(await calendar.invoke('update', ['ext:todo:r1', { date: '2026-12-10', endDate: '2026-12-12', startTime: '09:00', endTime: '12:00' }])).toMatchObject({ ok: true, value: true })
      expect(calls.schedule.at(-1)).toEqual(['r1', { date: '2026-12-10', endDate: '2026-12-12', startTime: '09:00', endTime: '12:00' }])
      expect(findContributed('ext:todo:r1')).toMatchObject({ dueDate: '2026-12-10', endDate: '2026-12-12', startTime: '09:00', endTime: '12:00' })
      await settle()
      expect(findContributed('ext:todo:r1')).toMatchObject({ dueDate: '2026-12-10', endDate: '2026-12-12' })

      // A Date column refuses a time: the row goes back.
      expect(await calendar.invoke('update', ['ext:todo:d1', { date: '2026-12-02', startTime: '10:00', endTime: '11:00' }])).toMatchObject({ ok: true, value: false })
      expect(findContributed('ext:todo:d1')).toMatchObject({ dueDate: '2026-12-01' })
      expect(findContributed('ext:todo:d1')?.startTime).toBeUndefined()
      expect(await setContributedSchedule('ext:todo:d1', { date: '2026-12-03' })).toBe(true)
      expect(findContributed('ext:todo:d1')?.dueDate).toBe('2026-12-03')
      // No `schedule`: the time is fixed.
      expect(await setContributedSchedule('ext:todo:f1', { date: '2026-12-03' })).toBe(false)
      expect(await calendar.invoke('update', ['ext:todo:r1', { date: '2026-12-10', title: 'x' }])).toMatchObject({ ok: true, value: false })

      // "Open in To-Do" shows the row in To-Do; "Open in Cortex" opens the provider.
      expect(await calendar.invoke('open', ['ext:todo:r1'])).toMatchObject({ ok: true })
      expect(mock.api.workspace.revealOwnPanel).toHaveBeenCalledWith('left_sidebar')
      const { revealRequestStore } = await import('../src/runtime')
      expect(revealRequestStore().get()).toMatchObject({ todoId: 'ext:todo:r1', mode: 'focus' })
      const { getView } = await import('../src/state/viewStore')
      expect(getView()).toEqual({ kind: 'sources', owners: ['todo'] })
      expect(calls.open).toEqual([])
      const actions = await calendar.invoke('actions', ['ext:todo:r1'])
      expect(actions.ok && (actions.value as Array<{ id: string; icon?: string }>)[0]).toMatchObject({ id: 'open-source', icon: expect.stringMatching(/^data:image\/svg\+xml/) })
      expect(await calendar.invoke('runAction', ['ext:todo:r1', 'open-source'])).toMatchObject({ ok: true, value: true })
      expect(await calendar.invoke('runAction', ['ext:todo:r1', 'edit'])).toMatchObject({ ok: true, value: true })
      expect(calls.open).toEqual(['r1', 'r1'])
    } finally {
      offCalendar()
      stop()
      offSource()
      disposeRuntime()
    }
  })
})

describe('the Plugins view (28 Nov)', () => {
  it('matches only the chosen plugins and survives a restart', async () => {
    const { matchesViewScope, parseView, serializeView } = await import('../src/model/views')
    const quiz = toContributedTodo({ id: 'a', title: 'Week 1', date: '2026-12-01' }, ref, true)!
    const other = toContributedTodo({ id: 'b', title: 'Other', date: '2026-12-01' }, { ...ref, owner: 'other' }, true)!
    const own = { ...quiz, id: 'todo-1', source: undefined }
    const view = { kind: 'sources' as const, owners: ['quiz'] }
    expect(matchesViewScope(quiz, view)).toBe(true)
    expect(matchesViewScope(other, view)).toBe(false)
    expect(matchesViewScope(own, view)).toBe(false)
    expect(parseView(serializeView({ kind: 'sources', owners: ['quiz', 'other'] }))).toEqual({ kind: 'sources', owners: ['quiz', 'other'] })
    expect(parseView('sources:%5B%5D')).toEqual({ kind: 'smart', id: 'all' })
    expect(parseView('sources:not-json')).toEqual({ kind: 'smart', id: 'all' })
  })
})
