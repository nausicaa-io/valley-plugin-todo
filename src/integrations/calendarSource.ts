import { patchForStatus } from '../state/statusStore'
import type {
  CalendarItemAction,
  CalendarItemBadge,
  CalendarItemPatch,
  CalendarSourceItem,
  CalendarItemSourceV2
} from '@valley/plugin-sdk'
import {
  CALENDAR_ITEM_SOURCE_REVISION_V1,
  CALENDAR_ITEM_SOURCE_V2
} from '@valley/plugin-sdk'
import { parseAppOpenUrl } from '@valley/plugin-sdk/paths'
import { openLocation } from '../ui/LocationField'
import { api, captureTodoScope, revealRequestStore } from '../runtime'
import type { TodoPriority, TodoRecord } from '../types'
import { appendTodo, deleteTodo, updateTodo } from '../data/undo'
import { loadCalendarTodoPage, loadTodo, onCalendarItemsChanged } from '../data/reads'
import { groupColorFor, type TodoGroup } from '../model/groups'
import { getGroups, onGroupsChanged } from '../state/groupStore'
import { DEFAULT_VIEW, setView } from '../state/viewStore'
import { generateId } from '../domain/ids'
import { isTodoPriority } from '../domain/validation'
import { spanEnd } from '../model/span'
import { uiText } from '../localization'
import { findContributed, getContributedTodos, isContributedId, onContributedTodos, openContributed, setContributedCompleted, setContributedSchedule } from './itemSources'

export function openTodoCalendar(todo: TodoRecord): boolean {
  const date = todo.dueDate?.slice(0, 10)
  if (!date) return false
  const sourceId = api.interop.services.providers(CALENDAR_ITEM_SOURCE_V2)
    .find((source) => source.owner === api.pluginId)?.providerId
  void api.links.open({ category: 'date', value: date, context: { startTime: todo.startTime, endTime: todo.endTime, sourceId, itemId: todo.id } })
  return true
}

function asPriority(value: string | undefined, fallback: TodoPriority): TodoPriority {
  return isTodoPriority(value) ? value : fallback
}

/**
 * What the todo carries, so a calendar can draw it on the chip instead of making
 * the user right-click every item to find out. One badge per menu entry below.
 */
function badges(todo: TodoRecord): CalendarItemBadge[] | undefined {
  const out: CalendarItemBadge[] = []
  if (todo.filePath) out.push('note')
  if (todo.attachments?.length) out.push('attachment')
  if (todo.urls?.length) out.push('link')
  if (todo.location) out.push('location')
  return out.length > 0 ? out : undefined
}

/**
 * A grouped todo carries its group's colour across, so one task is one colour in
 * both plugins. An explicit `todo.color` still wins — that is the per-task
 * override, and the group is only its default.
 *
 * A todo with no group deliberately sends **no** colour: absent means "the
 * calendar's own rules decide", which keeps colouring by priority and status
 * working for the ungrouped tasks that have always relied on it.
 */
function toItem(todo: TodoRecord, groups: TodoGroup[]): CalendarSourceItem | null {
  if (!todo.dueDate) return null
  return {
    badges: badges(todo),
    icon: 'list-todo',
    id: todo.id,
    documentRef: { pluginId: api.pluginId, sourceId: 'tasks', itemId: todo.id },
    title: todo.title,
    date: todo.dueDate.slice(0, 10),
    ...(spanEnd(todo) ? { endDate: spanEnd(todo) } : {}),
    startTime: todo.startTime,
    endTime: todo.endTime,
    completed: todo.completed,
    filePath: todo.filePath,
    tags: todo.tags,
    note: todo.note,
    location: todo.location,
    urls: todo.urls,
    attachments: todo.attachments,
    priority: todo.priority,
    status: todo.status,
    ...(todo.group ? { group: todo.group } : {}),
    ...(todo.color ? { color: todo.color } : todo.group ? { color: groupColorFor(todo.group, groups) } : {})
  }
}

/** A provider's glyph as the chip icon Calendar draws (an SVG data URI). */
function sourceIconUri(icon: { viewBox: string; path: string } | undefined): string {
  if (!icon) return 'list-todo'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.viewBox.replace(/[^0-9 .-]/g, '')}"><path fill="currentColor" d="${icon.path.replace(/[^0-9a-zA-Z .,-]/g, '')}"/></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/**
 * An item another plugin lists in To-Do (28 Nov), passed on to Calendar with its
 * namespaced id and its plugin's icon. Calendar moves and resizes it when its
 * provider can write its time (`schedule`, 28 Nov); the change goes to the
 * provider's `update`, never into To-Do's own tasks.
 */
/** The times Calendar may change on a forwarded item (29 Nov), read by Calendar 3.3.43+: `start` hides a block's end edge. */
const EDITABLE_TIMES = { date: 'day', datetime: 'start', range: 'range' } as const

function toForwardedItem(todo: TodoRecord, groups: TodoGroup[]): CalendarSourceItem {
  const schedule = todo.source?.schedule
  const item: CalendarSourceItem & { editableTimes?: 'day' | 'start' | 'range' } = {
    icon: sourceIconUri(todo.source?.icon),
    id: todo.id,
    title: todo.title,
    date: todo.dueDate.slice(0, 10),
    ...(spanEnd(todo) ? { endDate: spanEnd(todo) } : {}),
    ...(todo.startTime ? { startTime: todo.startTime } : {}),
    ...(todo.endTime ? { endTime: todo.endTime } : {}),
    ...(todo.source?.completable ? { completed: todo.completed } : {}),
    ...(todo.note ? { note: todo.note } : {}),
    ...(todo.group ? { group: todo.group, color: groupColorFor(todo.group, groups) } : {}),
    readOnly: !schedule,
    ...(schedule ? { editableTimes: EDITABLE_TIMES[schedule] } : {})
  }
  return item
}

/** The forwarded items that overlap `startDate`…`endDate`. */
function forwardedItems(startDate: string, endDate: string, groups: TodoGroup[]): CalendarSourceItem[] {
  return getContributedTodos()
    .filter((todo) => todo.dueDate && todo.dueDate.slice(0, 10) <= endDate && (spanEnd(todo) ?? todo.dueDate.slice(0, 10)) >= startDate)
    .map((todo) => toForwardedItem(todo, groups))
}

const SCHEDULE_KEYS = new Set(['date', 'endDate', 'startTime', 'endTime'])

function merge(todo: TodoRecord, patch: CalendarItemPatch): TodoRecord {
  return {
    ...todo,
    title: patch.title?.trim() || todo.title,
    dueDate: patch.date ?? todo.dueDate,
    // Calendar sends the end with every move of a span; a patch without one
    // keeps the task's own, which the writer carries along with a moved start.
    endDate: 'endDate' in patch ? patch.endDate : todo.endDate,
    startTime: 'startTime' in patch ? patch.startTime : todo.startTime,
    endTime: 'endTime' in patch ? patch.endTime : todo.endTime,
    note: 'note' in patch ? patch.note ?? '' : todo.note,
    location: 'location' in patch ? patch.location : todo.location,
    urls: 'urls' in patch ? patch.urls : todo.urls,
    attachments: 'attachments' in patch ? patch.attachments : todo.attachments,
    group: 'group' in patch ? patch.group : todo.group,
    tags: patch.tags ?? todo.tags,
    priority: asPriority(patch.priority, todo.priority),
    filePath: 'filePath' in patch ? patch.filePath : todo.filePath,
    ...(patch.completed === undefined ? {} : patchForStatus(patch.completed ? 'completed' : null)),
    updatedAt: new Date().toISOString()
  }
}

/** `Archive/Images/Apple - Lantern.png` → `Apple - Lantern.png`. */
function fileName(relPath: string): string {
  const cut = relPath.lastIndexOf('/')
  return cut === -1 ? relPath : relPath.slice(cut + 1)
}

const ATTACHMENT_PREFIX = 'attachment:'
const URL_PREFIX = 'url:'

/**
 * The menu the calendar shows on one of our todos.
 *
 * Everything hanging off a todo is reachable from here — the note it links, each
 * attachment, each external link — because the calendar's own click no longer
 * opens anything. A submenu appears only when there is something in it: an empty
 * "Open attachment ▸" is a promise the item cannot keep.
 */
function todoActions(todo: TodoRecord): CalendarItemAction[] {
  const actions: CalendarItemAction[] = [
    { id: 'open-owner', label: 'Open in To-Do', labelKey: 'todo.action.openInTodo', icon: 'checklist' },
    { id: 'edit', label: 'Edit', labelKey: 'todo.action.edit', icon: 'edit' }
  ]

  const openable: CalendarItemAction[] = []
  if (todo.filePath) {
    openable.push({
      id: 'open-note',
      label: 'Open note',
      labelKey: 'todo.action.openNote',
      description: fileName(todo.filePath),
      icon: 'note'
    })
  }
  const attachments = todo.attachments ?? []
  if (attachments.length > 0) {
    openable.push({
      id: 'open-attachment',
      label: 'Attachment',
      labelKey: 'todo.action.openAttachment',
      icon: 'attachment',
      submenu: attachments.map((relPath) => ({
        id: `${ATTACHMENT_PREFIX}${relPath}`,
        label: fileName(relPath),
        description: relPath,
        icon: 'attachment' as const
      }))
    })
  }
  const urls = todo.urls ?? []
  if (urls.length > 0) {
    openable.push({
      id: 'open-link',
      label: 'Link',
      labelKey: 'todo.action.openLink',
      icon: 'link',
      submenu: urls.map((url) => ({ id: `${URL_PREFIX}${url}`, label: url, icon: 'link' as const }))
    })
  }
  if (todo.location) {
    openable.push({
      id: 'show-on-map',
      label: 'Show on map',
      labelKey: 'todo.action.showOnMap',
      description: todo.location.name,
      icon: 'map'
    })
  }
  if (openable.length > 0) actions.push(...openable)
  return actions
}

async function runTodoAction(todo: TodoRecord, actionId: string): Promise<boolean> {
  if (actionId.startsWith(ATTACHMENT_PREFIX)) {
    const relPath = actionId.slice(ATTACHMENT_PREFIX.length)
    if (!(todo.attachments ?? []).includes(relPath)) return false
    api.workspace.openFile(relPath)
    return true
  }
  if (actionId.startsWith(URL_PREFIX)) {
    const url = actionId.slice(URL_PREFIX.length)
    if (!(todo.urls ?? []).includes(url)) return false
    const relPath = parseAppOpenUrl(url)
    if (relPath) api.workspace.openFile(relPath)
    else void api.files.openExternalUrl(url)
    return true
  }
  switch (actionId) {
    case 'open-owner':
    case 'edit':
      await api.workspace.revealOwnPanel('left_sidebar')
      // Select a list the todo is actually in first. Revealing the panel on
      // "Flagged" and scrolling to a row that list filters out is a click that
      // visibly does nothing.
      setView(todo.completed ? { kind: 'smart', id: 'completed' } : DEFAULT_VIEW)
      revealRequestStore().request(todo.id, actionId === 'edit' ? 'edit' : 'focus')
      return true
    case 'open-note':
      if (!todo.filePath) return false
      api.workspace.openFile(todo.filePath)
      return true
    case 'show-on-map':
      if (!todo.location) return false
      openLocation(todo.location)
      return true
    default:
      return false
  }
}

export function registerCalendarSource(): () => void {
  const scope = captureTodoScope()
  const session = generateId('calendar-source')
  let revision = 0
  let active = true
  const source: CalendarItemSourceV2 = {
    integration: {
      name: 'To-Do',
      version: '2.0.0',
      author: 'nausicaa',
      description: "Shows dated tasks in Calendar and its agenda. Open, edit, or complete a task directly from its calendar entry.",
      localized: {
        de: {
          name: 'To-Do',
          description: "Zeigt terminierte Aufgaben im Kalender und in der Agenda. Öffne, bearbeite oder erledige eine Aufgabe direkt über ihren Kalendereintrag."
        },
        es: {
          name: 'To-Do',
          description: "Muestra tareas con fecha en Calendario y su agenda. Abre, edita o completa una tarea desde su entrada del calendario."
        },
        fr: {
          name: 'To-Do',
          description: "Affiche les tâches datées dans Calendrier et son agenda. Ouvrez, modifiez ou terminez une tâche depuis son entrée du calendrier."
        },
        'zh-CN': {
          name: 'To-Do',
          description: "在日历及其日程中显示带日期的任务。可直接从日历条目打开、编辑或完成任务。"
        }
      }
    },
    list: async ({ startDate, endDate, limit, cursor }) => {
      let queryCursor: string | undefined
      const currentRevision = (): string => `${session}:${revision}`
      if (cursor) {
        let previous: { startDate?: unknown; endDate?: unknown; limit?: unknown; revision?: unknown; cursor?: unknown }
        try { previous = JSON.parse(cursor) } catch { throw new Error('Invalid Calendar source cursor.') }
        if (!previous || previous.startDate !== startDate || previous.endDate !== endDate || previous.limit !== limit || previous.revision !== currentRevision() || typeof previous.cursor !== 'string' || !previous.cursor) throw new Error('Calendar source cursor is stale or belongs to another range.')
        queryCursor = previous.cursor
      }
      scope.assertActive()
      if (!active) throw new Error('Calendar source was disposed.')
      const accepted = currentRevision()
      const page = await loadCalendarTodoPage(startDate, endDate, limit, queryCursor)
      scope.assertActive()
      if (!active) throw new Error('Calendar source was disposed.')
      if (cursor && accepted !== currentRevision()) throw new Error('Calendar source cursor is stale; restart the range.')
      const groups = getGroups()
      const published = currentRevision()
      const own = page.todos.map(todo => toItem(todo, groups)).filter((item): item is CalendarSourceItem => !!item)
      return {
        // Other plugins' items ride on the last page, so a range lists each of them once.
        items: page.cursor ? own : [...own, ...forwardedItems(startDate, endDate, groups)],
        revision: published,
        ...(page.cursor ? { cursor: JSON.stringify({ startDate, endDate, limit, revision: published, cursor: page.cursor }) } : {})
      }
    },

    create: async (date, patch) => {
      const title = patch.title?.trim()
      if (!title) return false
      const now = new Date().toISOString()
      return appendTodo({
        id: generateId('todo'),
        title,
        completed: patch.completed ?? false,
        priority: asPriority(patch.priority, 'normal'),
        dueDate: date,
        ...(patch.endDate && patch.endDate > date ? { endDate: patch.endDate } : {}),
        startTime: patch.startTime,
        endTime: patch.endTime,
        note: patch.note ?? '',
        location: patch.location,
        urls: patch.urls,
        attachments: patch.attachments,
        group: patch.group,
        tags: patch.tags ?? [],
        filePath: patch.filePath,
        createdAt: now,
        updatedAt: now
      })
    },

    update: async (itemId, patch) => {
      if (isContributedId(itemId)) {
        const keys = Object.keys(patch).filter((key) => (patch as Record<string, unknown>)[key] !== undefined)
        if (keys.length === 1 && typeof patch.completed === 'boolean') return setContributedCompleted(itemId, patch.completed)
        // A move or resize in Calendar's grid: the item's whole new time.
        if (typeof patch.date === 'string' && keys.every((key) => SCHEDULE_KEYS.has(key))) {
          return setContributedSchedule(itemId, { date: patch.date, endDate: patch.endDate, startTime: patch.startTime, endTime: patch.endTime })
        }
        return false
      }
      const todo = await loadTodo(itemId)
      return todo ? updateTodo(todo.id, merge(todo, patch), todo.updatedAt) : false
    },

    remove: async (itemId) => (isContributedId(itemId) ? false : deleteTodo(itemId)),

    // "Open in To-Do" shows the row in To-Do's sidebar, another plugin's item too
    // (28 Nov: it opened that plugin instead, the same as "Open in Cortex").
    open: async (itemId) => {
      const foreign = findContributed(itemId)
      if (foreign?.source) {
        await api.workspace.revealOwnPanel('left_sidebar')
        setView(foreign.completed ? { kind: 'smart', id: 'completed' } : { kind: 'sources', owners: [foreign.source.owner] })
        revealRequestStore().request(foreign.id, 'focus')
        return
      }
      if (isContributedId(itemId)) return
      const todo = await loadTodo(itemId)
      await api.workspace.revealOwnPanel('left_sidebar')
      if (todo) {
        setView(todo.completed ? { kind: 'smart', id: 'completed' } : DEFAULT_VIEW)
        revealRequestStore().request(todo.id, 'focus')
      }
    },

    configure: () => api.workspace.openOwnSettings(),

    actions: async (itemId) => {
      const foreign = findContributed(itemId)
      // The provider's own glyph leads the entry (an SVG data URI, which Calendar
      // 3.3.40+ draws; an older Calendar falls back to To-Do's icon).
      if (foreign?.source) return [{ id: 'open-source', label: uiText('todo.sources.open', { p0: foreign.source.name }), icon: (foreign.source.icon ? sourceIconUri(foreign.source.icon) : 'open') as CalendarItemAction['icon'] }]
      if (isContributedId(itemId)) return []
      const todo = await loadTodo(itemId)
      return todo ? todoActions(todo) : []
    },

    runAction: async (itemId, actionId) => {
      // Calendar's double-click asks for `edit`: another plugin's item is edited there.
      if (isContributedId(itemId)) return actionId === 'open-source' || actionId === 'edit' ? openContributed(itemId) : false
      const todo = await loadTodo(itemId)
      return todo ? runTodoAction(todo, actionId) : false
    }
  }

  const bump = (): void => {
    api.interop.state.publish(CALENDAR_ITEM_SOURCE_REVISION_V1, ++revision)
  }
  api.interop.state.publish(CALENDAR_ITEM_SOURCE_REVISION_V1, revision)
  const offChanges = onCalendarItemsChanged(bump)
  // Recolouring a group is a settings write, not a todo write — without this the
  // calendar keeps serving the old colour until some unrelated todo changes.
  const offGroups = onGroupsChanged(bump)
  // Another plugin's items changed, or one was shown or hidden from the header.
  const offContributed = onContributedTodos(bump)
  const offSource = api.interop.services.provide(CALENDAR_ITEM_SOURCE_V2, source)
  return () => {
    active = false
    offChanges()
    offGroups()
    offContributed()
    offSource()
    api.interop.state.publish(CALENDAR_ITEM_SOURCE_REVISION_V1, null)
  }
}
