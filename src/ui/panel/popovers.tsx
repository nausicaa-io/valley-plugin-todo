import { React } from '../../runtime'
import type { ReactElement } from 'react'
import { CalendarClock, CreatedSortGlyph, Flag, NameSortGlyph, PriorityGlyph, SortAscending, SortDescending, UpdatedSortGlyph } from '../icons'
import { SORT_LABEL_KEYS, type SortDir, type SortField } from '../../model/sort'
import { uiText } from '../../localization'

/** The sort popover of the To-Do sidebar. */

export function sortFieldGlyph(field: SortField): ReactElement {
  if (field === 'flagged') return <Flag />
  if (field === 'priority') return <PriorityGlyph />
  if (field === 'due') return <CalendarClock />
  if (field === 'updated') return <UpdatedSortGlyph />
  if (field === 'created') return <CreatedSortGlyph />
  return <NameSortGlyph />
}

export function PanelSortPopover({
  sortField,
  setSortField,
  sortDir,
  setSortDir
}: {
  sortField: SortField
  setSortField: (value: SortField) => void
  sortDir: SortDir
  setSortDir: (value: SortDir) => void
}): ReactElement {
  const [selectedField, selectField] = React.useState(sortField)
  const [selectedDir, selectDir] = React.useState(sortDir)
  const sortOptions = Object.entries(SORT_LABEL_KEYS) as [SortField, string][]
  return (
    <div className="todo-filter-popover-body">
      <div className="todo-sort-heading">
        <span>{uiText('todo.filters.sort')}</span>
        <div className="todo-sort-directions">
          <button
            className={`todo-sort-direction${selectedDir === 'desc' ? ' active' : ''}`}
            type="button"
            aria-label={uiText('auto.01e635f27ec2')}
            title={uiText('auto.01e635f27ec2')}
            aria-pressed={selectedDir === 'desc'}
            onClick={() => {
              selectDir('desc')
              setSortDir('desc')
            }}
          >
            <SortDescending />
          </button>
          <button
            className={`todo-sort-direction${selectedDir === 'asc' ? ' active' : ''}`}
            type="button"
            aria-label={uiText('auto.4fee0a06b6e4')}
            title={uiText('auto.4fee0a06b6e4')}
            aria-pressed={selectedDir === 'asc'}
            onClick={() => {
              selectDir('asc')
              setSortDir('asc')
            }}
          >
            <SortAscending />
          </button>
        </div>
      </div>
      <div className="todo-sort-options">
        {sortOptions.map(([field, key]) => (
          <button
            key={field}
            type="button"
            className={`todo-sort-option${selectedField === field ? ' active' : ''}`}
            aria-pressed={selectedField === field}
            onClick={() => {
              selectField(field)
              setSortField(field)
            }}
          >
            {sortFieldGlyph(field)}
            <span>{uiText(key)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
