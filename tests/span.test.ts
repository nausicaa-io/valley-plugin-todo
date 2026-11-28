import { describe, expect, it } from 'vitest'
import config from '../config.json'
import { normalizeTodoRecord, taskRow } from '../src/domain/records'
import { followSpan, lastDay, normalizeSpan, spanEnd, whenText } from '../src/model/span'

const day = (iso: string): string => iso.slice(5)

describe('tasks that end on a later day', () => {
  it('declares an additive v5: one nullable end-date column, one migration from v4', () => {
    const tasks = config.datasets.find((dataset) => dataset.id === 'tasks')!
    expect(tasks.version).toBe(5)
    expect((tasks.columns as Record<string, unknown>).endDate).toEqual({ type: 'text', nullable: true })
    const migration = config.datasetMigrations.find((entry) => entry.id === 'end-date-v5')!
    expect(migration).toMatchObject({ store: 'durable', fromVersion: 4, toVersion: 5 })
    expect(migration.steps).toEqual([{ operation: 'add-column', dataset: 'tasks', column: 'endDate', definition: { type: 'text', nullable: true } }])
  })

  it('reads a saved v4 row unchanged and stores no end date for it', () => {
    const row = { id: 'a', title: 'Old', completed: false, priority: 'normal', dueDate: '2026-08-10', startTime: '09:00', endTime: '10:00', note: '', createdAt: '2026-08-01T00:00:00.000Z', updatedAt: '2026-08-01T00:00:00.000Z' }
    const record = normalizeTodoRecord(row)
    expect(record).toMatchObject({ dueDate: '2026-08-10', startTime: '09:00', endTime: '10:00' })
    expect(record.endDate).toBeUndefined()
    expect(taskRow(record).endDate).toBeNull()
  })

  it('keeps an end date only after the start date, and an earlier end time only across days', () => {
    expect(normalizeSpan({ dueDate: '2026-08-10', endDate: '2026-08-10', startTime: '14:00', endTime: '11:00' })).toEqual({ dueDate: '2026-08-10', endDate: undefined, startTime: '14:00', endTime: undefined })
    expect(normalizeSpan({ dueDate: '2026-08-10', endDate: '2026-08-09' }).endDate).toBeUndefined()
    expect(normalizeSpan({ dueDate: '2026-08-10', endDate: '2026-08-12', startTime: '14:00', endTime: '11:00' })).toMatchObject({ endDate: '2026-08-12', endTime: '11:00' })
    expect(spanEnd({ dueDate: '', endDate: '2026-08-12' })).toBeUndefined()
  })

  it('moves the end date with a moved start date unless the end was set too', () => {
    const current = { dueDate: '2026-08-10', endDate: '2026-08-12' }
    expect(followSpan(current, { ...current, dueDate: '2026-08-17' }).endDate).toBe('2026-08-19')
    expect(followSpan(current, { ...current, dueDate: '2026-08-17', endDate: '2026-08-20' }).endDate).toBe('2026-08-20')
    expect(followSpan(current, { ...current, dueDate: '' }).endDate).toBeUndefined()
    expect(followSpan({ dueDate: '2026-08-10' }, { dueDate: '2026-08-11' } as { dueDate: string; endDate?: string }).endDate).toBeUndefined()
  })

  it('is overdue after its last day and reads from start to end', () => {
    expect(lastDay({ dueDate: '2026-08-10', endDate: '2026-08-12' })).toBe('2026-08-12')
    expect(lastDay({ dueDate: '2026-08-10' })).toBe('2026-08-10')
    expect(whenText({ dueDate: '2026-08-10', startTime: '09:00', endTime: '10:00' }, day)).toBe('08-10 09:00–10:00')
    expect(whenText({ dueDate: '2026-08-10', endDate: '2026-08-12', startTime: '14:00', endTime: '11:00' }, day)).toBe('08-10 14:00 → 08-12 11:00')
    expect(whenText({ dueDate: '2026-08-10', endDate: '2026-08-12' }, day, false)).toBe('→ 08-12')
  })
})

describe('formatShortDate (28 Nov)', () => {
  it('drops the year and its separator for a span in the table', async () => {
    const { formatShortDate } = await import('../src/model/sort')
    expect(formatShortDate('2026-11-30', 'dd.mm.yyyy')).toBe('30.11')
    expect(formatShortDate('2026-11-30', 'dd-mm-yyyy')).toBe('30-11')
    expect(formatShortDate('2026-11-30', 'yyyy-mm-dd')).toBe('11-30')
    expect(formatShortDate('2026-11-30', 'mm/dd/yyyy')).toBe('11/30')
  })
})
