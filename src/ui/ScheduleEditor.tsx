import { React, api } from '../runtime'
import type { ReactElement } from 'react'
import type { TodoRecord } from '../types'
import { uiText } from '../localization'
import { isoDay } from '../model/dates'
import { formatDueLabel } from '../model/sort'
import { followSpan, normalizeSpan, spanEnd } from '../model/span'

type Schedule = Pick<TodoRecord, 'dueDate' | 'endDate' | 'startTime' | 'endTime'>

function scheduleOf(todo: TodoRecord): Schedule {
  return normalizeSpan({ dueDate: todo.dueDate?.slice(0, 10) ?? '', endDate: todo.endDate, startTime: todo.startTime, endTime: todo.endTime })
}

/**
 * When a task starts and ends: Start and End each pick their day in the one
 * calendar panel and their time below it. End on the start day is a task of
 * one day; a later end day makes it a span, which Calendar draws as one block
 * from its start time to its end time.
 */
export function ScheduleEditor({ todo, onPatch }: { todo: TodoRecord; onPatch: (patch: Partial<TodoRecord>) => void }): ReactElement {
  const [value, setValue] = React.useState<Schedule>(() => scheduleOf(todo))
  const [side, setSide] = React.useState<'start' | 'end'>('start')
  const { DateTimePicker, TimeField } = api.ui.settings
  const end = spanEnd(value)
  const write = (change: Partial<Schedule>): void => {
    const next = normalizeSpan(followSpan(value, { ...value, ...change }))
    if (!next.dueDate) Object.assign(next, { endDate: undefined, startTime: undefined, endTime: undefined })
    setValue(next)
    onPatch({ dueDate: next.dueDate, endDate: next.endDate, startTime: next.startTime, endTime: next.endTime })
  }
  const today = isoDay()
  const day = (iso: string): string => formatDueLabel(iso, today, { today: uiText('todo.due.today'), tomorrow: uiText('todo.due.tomorrow'), yesterday: uiText('todo.due.yesterday') }, api.ui.language(), api.getState().dateFormat)
  const tab = (id: 'start' | 'end', label: string, shown: string, disabled = false): ReactElement => (
    <button
      type="button"
      role="tab"
      className="todo-schedule-side"
      aria-selected={side === id}
      disabled={disabled}
      onClick={() => setSide(id)}
    >
      <span className="todo-schedule-side-label">{label}</span>
      <span className="todo-schedule-side-day">{shown || '–'}</span>
    </button>
  )
  const startTime = (
    <TimeField
      value={value.startTime ?? ''}
      disabled={!value.dueDate}
      ariaLabel={uiText('auto.88d8206d586a')}
      placeholder={uiText('auto.88d8206d586a')}
      onChange={(picked) => write({ startTime: picked || undefined, ...(picked ? {} : { endTime: undefined }) })}
    />
  )
  const endTime = (
    <TimeField
      value={value.endTime ?? ''}
      disabled={!value.startTime}
      ariaLabel={uiText('auto.cd7800da7f4f')}
      placeholder={uiText('auto.cd7800da7f4f')}
      onChange={(picked) => {
        // On one day the end follows the start; across days any time is an end.
        if (picked && !end && value.startTime && picked <= value.startTime) { setValue({ ...value }); return }
        write({ endTime: picked || undefined })
      }}
    />
  )
  // Start and End side by side, each with its time under it; the panel below picks the selected side's day.
  return (
    <div className="todo-cell-editor todo-schedule">
      <div className="todo-schedule-ends" role="tablist" aria-label={uiText('todo.edit.schedule')}>
        {tab('start', uiText('todo.schedule.start'), value.dueDate ? day(value.dueDate) : '')}
        {tab('end', uiText('todo.schedule.end'), end ? day(end) : value.dueDate ? uiText('todo.schedule.sameDay') : '', !value.dueDate)}
        {startTime}
        {endTime}
      </div>
      {side === 'start' ? (
        <DateTimePicker
          key="start"
          mode="date"
          value={value.dueDate}
          ariaLabel={uiText('todo.field.dueDate')}
          autoFocus
          onChange={(picked) => write({ dueDate: picked })}
        />
      ) : (
        <DateTimePicker
          key="end"
          mode="date"
          value={end ?? value.dueDate}
          min={value.dueDate}
          clearable={!!end}
          ariaLabel={uiText('todo.field.endDate')}
          autoFocus
          onChange={(picked) => write({ endDate: picked && picked > value.dueDate ? picked : undefined })}
        />
      )}
    </div>
  )
}
