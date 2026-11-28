import type { TodoPriority, TodoRecord } from '../types'
import { formatIsoDateByPattern, formatIsoDateByShortPattern } from '@valley/plugin-sdk/datePattern'
import { addDays, isoDay, parseLocalDate } from './dates'
import { kernelOrder } from './orderKernel'
import { PRIORITY_RANK, titleCollator } from './orderKeys'

export { addDays, isoDay, parseLocalDate }

interface PriorityDef {
  id: TodoPriority
  labelKey: string
  symbol: string
}

export const PRIORITIES: PriorityDef[] = [
  { id: 'normal', labelKey: 'todo.priority.none', symbol: '' },
  { id: 'low', labelKey: 'todo.priority.low', symbol: '!' },
  { id: 'medium', labelKey: 'todo.priority.medium', symbol: '!!' },
  { id: 'high', labelKey: 'todo.priority.high', symbol: '!!!' }
]

export type SortField = 'due' | 'priority' | 'flagged' | 'updated' | 'created' | 'name'
export type SortDir = 'desc' | 'asc'
/** Keys, resolved at render — a module-level `uiText` would freeze the language. */
export const SORT_LABEL_KEYS: Record<SortField, string> = {
  due: 'todo.sort.due',
  priority: 'todo.sort.priority',
  flagged: 'todo.flagged',
  updated: 'todo.sort.updated',
  created: 'todo.sort.created',
  name: 'todo.sort.name'
}

export function compareByName(a: TodoRecord, b: TodoRecord): number {
  return titleCollator.compare(a.title, b.title)
}

function compareTodos(a: TodoRecord, b: TodoRecord, field: SortField): number {
  if (field === 'name') {
    return compareByName(a, b)
  }
  if (field === 'priority') {
    // asc = high → normal (most urgent first); desc = normal → high
    const r = PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority]
    return r !== 0 ? r : byStartTimeThenPriority(a, b)
  }
  if (field === 'flagged') {
    const byFlag = Number(!!b.flagged) - Number(!!a.flagged)
    return byFlag !== 0 ? byFlag : byStartTimeThenPriority(a, b)
  }
  if (field === 'due') return byDueDate(a, b)
  const key = field === 'created' ? 'createdAt' : 'updatedAt'
  const byDate = a[key].localeCompare(b[key])
  return byDate !== 0 ? byDate : compareByName(a, b)
}

/**
 * No-deadline first, then by due date: most urgent first, or newest first.
 * Start time, then priority, then title break same-date (and no-date) ties in
 * either direction.
 */
function byDueDate(a: TodoRecord, b: TodoRecord, newestFirst = false): number {
  const ad = a.dueDate || ''
  const bd = b.dueDate || ''
  if (!ad && !bd) return byStartTimeThenPriority(a, b)
  if (!ad) return -1
  if (!bd) return 1
  const byDate = newestFirst ? bd.localeCompare(ad) : ad.localeCompare(bd)
  return byDate !== 0 ? byDate : byStartTimeThenPriority(a, b)
}

export function byPriorityThenName(a: TodoRecord, b: TodoRecord): number {
  const byPriority = PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority]
  return byPriority !== 0 ? byPriority : compareByName(a, b)
}

// Same-day tie-break: timed todos chronological (start time ascending), untimed
// after them, then priority/name. Keeps the list in step with the calendar.
export function byStartTimeThenPriority(a: TodoRecord, b: TodoRecord): number {
  const at = a.startTime || ''
  const bt = b.startTime || ''
  if (at && bt) {
    const byStart = at.localeCompare(bt)
    if (byStart !== 0) return byStart
  } else if (at) {
    return -1
  } else if (bt) {
    return 1
  }
  return byPriorityThenName(a, b)
}

/**
 * Sort by one column's value: text A→Z or numbers ascending, flipped for desc.
 * Rows without a value stay last in either direction; the title breaks ties.
 */
export function sortTodosByKey(todos: TodoRecord[], key: (todo: TodoRecord) => string | number | undefined, dir: SortDir): TodoRecord[] {
  const keys = new Map(todos.map((todo) => [todo, key(todo)]))
  const empty = (value: string | number | undefined): boolean => value === undefined || value === ''
  return [...todos].sort((a, b) => {
    const av = keys.get(a)
    const bv = keys.get(b)
    if (empty(av) !== empty(bv)) return empty(av) ? 1 : -1
    let order = 0
    if (!empty(av) && !empty(bv)) {
      order = typeof av === 'number' && typeof bv === 'number' ? av - bv : titleCollator.compare(String(av), String(bv))
    }
    if (order !== 0) return dir === 'asc' ? order : -order
    return compareByName(a, b)
  })
}

/**
 * `todos` by one field. The Rust kernel orders long lists; `compareTodos` is
 * the definition of the order and sorts whatever the kernel does not take.
 */
export function sortTodos(todos: TodoRecord[], field: SortField, dir: SortDir): TodoRecord[] {
  const fast = kernelOrder(todos, field, { descending: dir === 'desc' })
  if (fast) return fast.ordered
  // Newest due date first keeps undated tasks first and same-day tasks in start order; every other field flips whole.
  if (field === 'due' && dir === 'desc') return [...todos].sort((a, b) => byDueDate(a, b, true))
  return [...todos].sort(dir === 'asc' ? (a, b) => compareTodos(a, b, field) : (a, b) => -compareTodos(a, b, field))
}

export function formatDate(value: string, pattern = 'dd-mm-yyyy'): string {
  return value ? formatIsoDateByPattern(value, pattern) : ''
}

/** The numeric date without its year ("30.11"), for the two ends of a span in a narrow cell (28 Nov). */
export function formatShortDate(value: string, pattern?: string): string {
  const full = formatDate(value, pattern)
  const year = value.slice(0, 4)
  return full.replace(new RegExp(`[^0-9]?${year}[^0-9]?`), (match) => (match.length === year.length + 2 ? match[0] : ''))
}

/**
 * The date as a **section header** reads it — "Mon 1 Jun". Deliberately a third
 * formatter beside {@link formatDate} (numeric, for chips) and
 * {@link formatDueLabel} (relative, for a row's meta line): a header sits above
 * a group of rows and has to name the day unambiguously *and* compactly, so it
 * takes the weekday but never "Today".
 */
export function formatDayHeader(value: string, locale?: string, pattern = 'ddd d mmm'): string {
  return formatIsoDateByShortPattern(value.slice(0, 10), pattern, locale)
}

/** Relative day names the row shows instead of a date, supplied translated. */
interface DueLabels {
  today: string
  tomorrow: string
  yesterday: string
}

/**
 * The date as a row reads it: "Today", "Tomorrow", "Yesterday", a weekday inside
 * the coming week, else the numeric date. Deliberately a *second* formatter —
 * {@link formatDate} is what the calendar filter chips show, and a chip reading
 * "Today" would no longer say which day was picked.
 *
 * Pure: the caller passes the translated words and the locale, so the rule stays
 * testable without an i18n instance.
 */
export function formatDueLabel(
  value: string,
  today: string,
  labels: DueLabels,
  locale?: string,
  datePattern = 'dd-mm-yyyy'
): string {
  if (!value) return ''
  const day = value.slice(0, 10)
  if (day === today) return labels.today
  const [y, m, d] = day.split('-').map(Number)
  const [ty, tm, td] = today.split('-').map(Number)
  if (!y || !m || !d || !ty || !tm || !td) return formatDate(value, datePattern)
  const target = new Date(y, m - 1, d)
  const base = new Date(ty, tm - 1, td)
  const days = Math.round((target.getTime() - base.getTime()) / 86400000)
  if (days === 1) return labels.tomorrow
  if (days === -1) return labels.yesterday
  if (days > 1 && days < 7) return target.toLocaleDateString(locale, { weekday: 'long' })
  return formatDate(value, datePattern)
}
