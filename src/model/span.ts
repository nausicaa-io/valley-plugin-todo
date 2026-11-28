import type { TodoRecord } from '../types'
import { addDays, parseLocalDate } from './dates'

const DAY = /^\d{4}-\d{2}-\d{2}$/

/** Whole days from `from` to `to`, both `YYYY-MM-DD`. */
export function daysBetween(from: string, to: string): number {
  const a = parseLocalDate(from)
  const b = parseLocalDate(to)
  return a && b ? Math.round((b.getTime() - a.getTime()) / 86400000) : 0
}

/** The last day of a task that ends on a later day than it starts, else undefined. */
export function spanEnd(todo: Pick<TodoRecord, 'dueDate' | 'endDate'>): string | undefined {
  const start = todo.dueDate?.slice(0, 10)
  const end = todo.endDate?.slice(0, 10)
  return start && end && DAY.test(end) && end > start ? end : undefined
}

/**
 * A task's span as stored: the end date only after the start date, and an end
 * time before or at the start time only when the task ends on a later day.
 */
export function normalizeSpan<T extends Pick<TodoRecord, 'dueDate' | 'endDate' | 'startTime' | 'endTime'>>(todo: T): T {
  const endDate = spanEnd(todo)
  const { startTime } = todo
  const endTime = startTime && todo.endTime && (endDate || todo.endTime > startTime) ? todo.endTime : undefined
  return { ...todo, endDate, endTime }
}

/**
 * A moved start date carries the end date with it, so a three-day task moved a
 * week on stays three days. Only when the caller left the end date as it was:
 * an end date it set itself is kept.
 */
export function followSpan<T extends Pick<TodoRecord, 'dueDate' | 'endDate'>>(current: Pick<TodoRecord, 'dueDate' | 'endDate'>, next: T): T {
  const was = spanEnd(current)
  if (!was || next.endDate !== current.endDate) return next
  const from = current.dueDate.slice(0, 10)
  const to = next.dueDate?.slice(0, 10)
  if (!to) return { ...next, endDate: undefined }
  if (to === from) return next
  return { ...next, endDate: addDays(was, daysBetween(from, to)) }
}

/** The day a task is overdue after: its end day for a span, else its due day. */
export function lastDay(todo: Pick<TodoRecord, 'dueDate' | 'endDate'>): string {
  return spanEnd(todo) ?? todo.dueDate?.slice(0, 10) ?? ''
}

/**
 * "09:00–10:00" on one day, or "Mon 09:00 → Wed 11:00" across days, with the
 * caller's day words. Empty when the task has no date.
 */
export function whenText(todo: Pick<TodoRecord, 'dueDate' | 'endDate' | 'startTime' | 'endTime'>, day: (iso: string) => string, withStartDay = true): string {
  if (!todo.dueDate) return ''
  const end = spanEnd(todo)
  if (!end) {
    const time = todo.startTime ? `${todo.startTime}${todo.endTime ? `–${todo.endTime}` : ''}` : ''
    return [withStartDay ? day(todo.dueDate.slice(0, 10)) : '', time].filter(Boolean).join(' ')
  }
  const from = [withStartDay ? day(todo.dueDate.slice(0, 10)) : '', todo.startTime ?? ''].filter(Boolean).join(' ')
  const to = [day(end), todo.endTime ?? ''].filter(Boolean).join(' ')
  return from ? `${from} → ${to}` : `→ ${to}`
}
