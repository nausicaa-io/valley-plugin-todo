/**
 * Todo record types. The shapes are shared with the host (the global search hit
 * carries a `TodoRecord`), so they live in `@valley/plugin-sdk/types` and are re-exported
 * here for the plugin's internal modules to import from one place.
 *
 * A status is either one of the SDK's built-in statuses or a status the user
 * created (`custom-…`). The tasks dataset keeps the nearest built-in in its
 * `status` column so other plugins keep reading a known value, and the custom id
 * in `customStatus`.
 */
import type {
  TodoRecord as SdkTodoRecord,
  TodoStatus as BuiltinTodoStatus,
  TodoStatusChange as SdkTodoStatusChange
} from '@valley/plugin-sdk/types'

export type { TodoPriority, TodoSession } from '@valley/plugin-sdk/types'
export type { BuiltinTodoStatus }

export type CustomStatusId = `custom-${string}`
export type TodoStatus = BuiltinTodoStatus | CustomStatusId
export type TodoStatusChange = Omit<SdkTodoStatusChange, 'from' | 'to'> & { from: TodoStatus; to: TodoStatus }
export type TodoRecord = Omit<SdkTodoRecord, 'status' | 'statusHistory'> & {
  /** Inclusive last day, `YYYY-MM-DD`, of a task that ends on a later day than `dueDate`; absent for a one-day task. */
  endDate?: string
  status?: TodoStatus
  statusHistory?: TodoStatusChange[]
  /** Set only on an item another plugin lists through `todo.itemSource`: shown read-only, never saved. */
  source?: TodoItemSourceRef
}

/** Where a listed item comes from (28 Nov). */
export interface TodoItemSourceRef {
  /** The providing plugin's id. */
  owner: string
  providerId: string
  /** The item's id within its provider. */
  itemId: string
  /** The provider's name in the app's language. */
  name: string
  icon?: { viewBox: string; path: string }
  /** The provider can set the done state of this item. */
  completable: boolean
  /** The time the provider can write for this item (`todo.itemSource` 1.1.0); absent, its time is fixed. */
  schedule?: 'date' | 'datetime' | 'range'
}
