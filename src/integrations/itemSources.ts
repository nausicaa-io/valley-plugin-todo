import { api } from '../runtime'
import type { TodoItemSourceRef, TodoRecord } from '../types'
import {
  TODO_ITEM_SOURCE_LIMITS,
  TODO_ITEM_SOURCE_REVISION_V1,
  TODO_ITEM_SOURCE_V1,
  type TodoSourceIcon,
  type TodoSourceIntegration,
  type TodoSourceItem,
  type TodoSourcePage,
  type TodoSourcePatch,
  type TodoSourceSchedule
} from './todoItemSourceContract'

/**
 * Items other plugins list in To-Do through `todo.itemSource` (28 Nov). They are
 * shown beside the tasks, read-only: their done state changes only through the
 * provider's `update`, a click opens them in their own plugin, and no To-Do
 * writer ever saves them (their ids carry {@link CONTRIBUTED_PREFIX}). The
 * header's plugin button hides a provider (`hiddenItemSources`).
 */
export const CONTRIBUTED_PREFIX = 'ext:'
export const HIDDEN_SOURCES_KEY = 'hiddenItemSources'

export const isContributedId = (id: string | null | undefined): boolean => typeof id === 'string' && id.startsWith(CONTRIBUTED_PREFIX)
export const isContributed = (todo: Pick<TodoRecord, 'id' | 'source'> | null | undefined): boolean => !!todo && (!!todo.source || isContributedId(todo.id))
export const contributedId = (owner: string, itemId: string): string => `${CONTRIBUTED_PREFIX}${owner}:${itemId}`

export interface ItemSourceInfo {
  owner: string
  providerId: string
  name: string
  description?: string
  icon?: TodoSourceIcon
  count: number
  /** Items not done yet: the count beside the provider's sidebar row. */
  open: number
  hidden: boolean
}

interface Store {
  /** Every provider's items, hidden providers included. */
  all: TodoRecord[]
  visible: TodoRecord[]
  sources: ItemSourceInfo[]
  listeners: Set<() => void>
  generation: number
  /** What the lists last showed, so a listing that changed nothing re-renders nothing. */
  signature: string
}

const EMPTY_SIGNATURE = JSON.stringify([[], []])

function store(): Store {
  return api.runtime.getOrCreate('todo.itemSources', () => ({ all: [], visible: [], sources: [], listeners: new Set<() => void>(), generation: 0, signature: EMPTY_SIGNATURE }))
}

function emit(): void {
  for (const listener of [...store().listeners]) listener()
}

/** The items of the providers the header shows. */
export function getContributedTodos(): TodoRecord[] {
  return store().visible
}

/** Every provider, hidden ones included, for the header's plugin button. */
export function getItemSources(): ItemSourceInfo[] {
  return store().sources
}

export function onContributedTodos(listener: () => void): () => void {
  const listeners = store().listeners
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function findContributed(id: string | null | undefined): TodoRecord | undefined {
  return id && isContributedId(id) ? store().all.find((todo) => todo.id === id) : undefined
}

export function getHiddenSources(): string[] {
  const saved = api.settings.get()[HIDDEN_SOURCES_KEY]
  return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : []
}

export function setSourceHidden(owner: string, hidden: boolean): void {
  const current = getHiddenSources()
  const next = hidden ? [...new Set([...current, owner])] : current.filter((id) => id !== owner)
  applyVisibility(next)
  void api.settings.set(HIDDEN_SOURCES_KEY, next)
}

function applyVisibility(hidden: readonly string[] = getHiddenSources()): void {
  const s = store()
  const off = new Set(hidden)
  const visible = s.all.filter((todo) => !off.has(todo.source!.owner))
  const sources = s.sources.map((source) => ({ ...source, open: s.all.filter((todo) => todo.source!.owner === source.owner && !todo.completed).length, hidden: off.has(source.owner) }))
  const signature = JSON.stringify([visible, sources])
  if (signature === s.signature) return
  s.signature = signature
  s.visible = visible
  s.sources = sources
  emit()
}

const DATE = /^\d{4}-\d{2}-\d{2}$/
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/
const clip = (value: string, max: number = TODO_ITEM_SOURCE_LIMITS.text): string => value.slice(0, max)
const validIcon = (icon: TodoSourceIcon | undefined): TodoSourceIcon | undefined =>
  icon && icon.path.length <= TODO_ITEM_SOURCE_LIMITS.iconPath && icon.viewBox.length <= 64 ? { viewBox: icon.viewBox, path: icon.path } : undefined

/** The provider's name and description in the app's language. */
export function localizedIntegration(integration: TodoSourceIntegration | undefined, fallback: string): { name: string; description?: string } {
  const language = api.ui.language()
  const local = integration?.localized?.[language] ?? integration?.localized?.[language.split('-')[0]]
  const name = typeof local?.name === 'string' && local.name.trim() ? local.name : integration?.name?.trim() || fallback
  const description = typeof local?.description === 'string' && local.description.trim() ? local.description : integration?.description
  return { name: clip(name, 80), ...(description ? { description: clip(description) } : {}) }
}

/** A provider's item as a task row, or null when it is not a valid dated item. */
const SCHEDULES: readonly TodoSourceSchedule[] = ['date', 'datetime', 'range']

export function toContributedTodo(item: TodoSourceItem, ref: Omit<TodoItemSourceRef, 'itemId' | 'completable' | 'icon' | 'schedule'> & { icon?: TodoSourceIcon }, completable: boolean): TodoRecord | null {
  const title = item.title.trim()
  if (!item.id || !title || !DATE.test(item.date)) return null
  const startTime = item.startTime && TIME.test(item.startTime) ? item.startTime : undefined
  const endTime = startTime && item.endTime && TIME.test(item.endTime) ? item.endTime : undefined
  const endDate = item.endDate && DATE.test(item.endDate) && item.endDate > item.date ? item.endDate : undefined
  const icon = validIcon(item.icon) ?? ref.icon
  const completed = item.completed === true
  return {
    id: contributedId(ref.owner, item.id),
    title: clip(title),
    completed,
    ...(completed ? { status: 'completed' as const } : {}),
    priority: 'normal',
    dueDate: item.date,
    ...(endDate ? { endDate } : {}),
    ...(startTime ? { startTime } : {}),
    ...(endTime ? { endTime } : {}),
    note: item.note ? clip(item.note, TODO_ITEM_SOURCE_LIMITS.note) : '',
    tags: [],
    ...(item.group?.trim() ? { group: clip(item.group.trim(), 120) } : {}),
    // A fixed stamp: the rows order by their date, never by when they were read.
    createdAt: '1970-01-01T00:00:00.000Z',
    updatedAt: '1970-01-01T00:00:00.000Z',
    source: {
      owner: ref.owner,
      providerId: ref.providerId,
      itemId: item.id,
      name: ref.name,
      ...(icon ? { icon } : {}),
      completable: completable && item.completed !== undefined && item.readOnly !== true,
      // Only a provider with `update` can move an item.
      ...(completable && item.schedule && SCHEDULES.includes(item.schedule) ? { schedule: item.schedule } : {})
    }
  }
}

async function refresh(): Promise<void> {
  const s = store()
  const generation = ++s.generation
  const providers = api.interop.services.providers(TODO_ITEM_SOURCE_V1)
  const pages = await Promise.all(providers.map(async (provider) => {
    const result = await provider.invoke('list', [{ limit: TODO_ITEM_SOURCE_LIMITS.items }]).catch(() => null)
    return { provider, page: result?.ok ? result.value as TodoSourcePage : null }
  }))
  if (generation !== s.generation) return
  const all: TodoRecord[] = []
  const sources: ItemSourceInfo[] = []
  for (const { provider, page } of pages) {
    const integration = (provider.metadata as { integration?: TodoSourceIntegration } | undefined)?.integration
    const { name, description } = localizedIntegration(integration, provider.owner)
    const icon = validIcon(integration?.icon)
    const completable = provider.methods.includes('update')
    const items = (page?.items ?? [])
      .map((item) => toContributedTodo(item, { owner: provider.owner, providerId: provider.providerId, name, ...(icon ? { icon } : {}) }, completable))
      .filter((todo): todo is TodoRecord => !!todo)
    const seen = new Set<string>()
    for (const todo of items) {
      if (seen.has(todo.id)) continue
      seen.add(todo.id)
      all.push(todo)
    }
    sources.push({ owner: provider.owner, providerId: provider.providerId, name, ...(description ? { description } : {}), ...(icon ? { icon } : {}), count: seen.size, open: 0, hidden: false })
  }
  s.all = all
  s.sources = sources
  applyVisibility()
}

let pending: ReturnType<typeof setTimeout> | null = null
function scheduleRefresh(): void {
  if (pending) clearTimeout(pending)
  pending = setTimeout(() => { pending = null; void refresh() }, 30)
}

function providerOf(todo: TodoRecord) {
  return api.interop.services.providers(TODO_ITEM_SOURCE_V1).find((provider) => provider.providerId === todo.source?.providerId)
}

/** Ticks or unticks a listed item through its provider; the row shows the new state at once and goes back when the provider refuses. */
export async function setContributedCompleted(id: string, completed: boolean): Promise<boolean> {
  const todo = findContributed(id)
  const provider = todo ? providerOf(todo) : undefined
  if (!todo?.source?.completable || !provider) return false
  const s = store()
  const swap = (next: TodoRecord): void => {
    s.all = s.all.map((entry) => (entry.id === id ? next : entry))
    applyVisibility()
  }
  const { status: _status, ...rest } = todo
  swap({ ...rest, completed, ...(completed ? { status: 'completed' as const } : {}) })
  const result = await provider.invoke('update', [todo.source.itemId, { completed }]).catch(() => null)
  const ok = !!result?.ok && result.value === true
  if (!ok) swap(todo)
  scheduleRefresh()
  return ok
}

/** A listed item's new time, in To-Do's fields. */
export type ContributedSchedule = { date: string; endDate?: string; startTime?: string; endTime?: string }

/**
 * Moves or resizes a listed item through its provider (`todo.itemSource` 1.1.0),
 * from Calendar's week grid: the row and Calendar show the new time at once and
 * go back when the provider refuses it, for instance a time on a date-only item.
 */
export async function setContributedSchedule(id: string, next: ContributedSchedule): Promise<boolean> {
  const todo = findContributed(id)
  const provider = todo ? providerOf(todo) : undefined
  if (!todo?.source?.schedule || !provider || !DATE.test(next.date)) return false
  const patch: TodoSourcePatch = {
    date: next.date,
    ...(next.endDate && DATE.test(next.endDate) && next.endDate > next.date ? { endDate: next.endDate } : {}),
    ...(next.startTime && TIME.test(next.startTime) ? { startTime: next.startTime } : {}),
    ...(next.startTime && next.endTime && TIME.test(next.endTime) ? { endTime: next.endTime } : {})
  }
  const s = store()
  const swap = (entry: TodoRecord): void => {
    s.all = s.all.map((current) => (current.id === id ? entry : current))
    applyVisibility()
  }
  const { endDate: _endDate, startTime: _startTime, endTime: _endTime, ...rest } = todo
  swap({ ...rest, dueDate: patch.date!, ...(patch.endDate ? { endDate: patch.endDate } : {}), ...(patch.startTime ? { startTime: patch.startTime } : {}), ...(patch.endTime ? { endTime: patch.endTime } : {}) })
  const result = await provider.invoke('update', [todo.source.itemId, patch]).catch(() => null)
  const ok = !!result?.ok && result.value === true
  if (!ok) swap(todo)
  scheduleRefresh()
  return ok
}

/** Shows a listed item in its own plugin. */
export async function openContributed(id: string, options?: { newTab?: boolean }): Promise<boolean> {
  const todo = findContributed(id)
  const provider = todo ? providerOf(todo) : undefined
  if (!todo?.source || !provider) return false
  const result = await provider.invoke('open', options ? [todo.source.itemId, options] : [todo.source.itemId]).catch(() => null)
  return !!result?.ok && result.value === true
}

/** Follows the providers, their revisions and the hidden list; lists them again on every change. */
export function startItemSources(): () => void {
  const offServices = api.interop.services.subscribe(TODO_ITEM_SOURCE_V1, scheduleRefresh)
  const offRevisions = api.interop.state.subscribe(TODO_ITEM_SOURCE_REVISION_V1, scheduleRefresh)
  let hidden = getHiddenSources().join('\n')
  const offSettings = api.settings.subscribe(() => {
    const next = getHiddenSources().join('\n')
    if (next === hidden) return
    hidden = next
    applyVisibility()
  })
  const offLanguage = api.ui.onLanguageChanged(scheduleRefresh)
  scheduleRefresh()
  return () => {
    offServices()
    offRevisions()
    offSettings()
    offLanguage()
    if (pending) { clearTimeout(pending); pending = null }
    const s = store()
    s.generation++
    s.all = []
    s.visible = []
    s.sources = []
    if (s.signature !== EMPTY_SIGNATURE) emit()
    s.signature = EMPTY_SIGNATURE
  }
}
