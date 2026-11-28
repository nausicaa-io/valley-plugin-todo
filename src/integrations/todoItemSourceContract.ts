import { resolveInteropContract, type InteropContract, type InteropValueSchema } from '@valley/plugin-sdk'

/**
 * `todo.itemSource` (28 Nov): dated items another plugin lists in To-Do, the way
 * `calendar.itemSource` lists items in Calendar. A provider offers them, To-Do
 * shows them read-only beside its own tasks and, when To-Do is a Calendar source,
 * forwards them to Calendar. `todo.itemSourceRevision` is a number the provider
 * raises whenever its items change, so To-Do lists them again.
 *
 * The copies in the To-Do repository and every provider's repository are
 * byte-identical; every new key stays optional.
 */

/** A glyph of one path, filled with currentColor. */
export type TodoSourceIcon = { viewBox: string; path: string }

/** One dated item. Dates are `YYYY-MM-DD`, times `HH:mm`. */
export type TodoSourceItem = {
  /** Unique within its provider. */
  id: string
  title: string
  /** The (first) day. */
  date: string
  /** The inclusive last day of an item that runs over several days; later than `date`. */
  endDate?: string
  startTime?: string
  endTime?: string
  /** Present when the item can be done; To-Do ticks it only through `update`. */
  completed?: boolean
  note?: string
  /** A shared group name, so the item joins that group's list. */
  group?: string
  /** The item's own glyph; the provider's when absent. */
  icon?: TodoSourceIcon
  /** True when `completed` cannot be changed from To-Do. */
  readOnly?: boolean
  /**
   * The time `update` can write (1.1.0): `date` a day only, `datetime` a day and
   * a start time, `range` a start and an optional end (`endDate`, `endTime`).
   * Absent: the time cannot be changed from To-Do or Calendar.
   */
  schedule?: TodoSourceSchedule
}

export type TodoSourceSchedule = 'date' | 'datetime' | 'range'

/**
 * What `update` changes. `completed` alone sets the done state. With `date`
 * (1.1.0) the patch is the item's whole new time and a key left out is cleared;
 * the provider resolves false when the item cannot hold it.
 */
export type TodoSourcePatch = {
  completed?: boolean
  date?: string
  endDate?: string
  startTime?: string
  endTime?: string
}

export type TodoSourceIntegration = {
  name: string
  description?: string
  icon?: TodoSourceIcon
  /** By language (`de`, `fr`, …): `{ name?, description? }`. */
  localized?: Record<string, { name?: string; description?: string }>
}

export type TodoSourceListRequest = { limit: number }
export type TodoSourcePage = { items: TodoSourceItem[]; revision: string }

export interface TodoItemSource {
  integration: TodoSourceIntegration
  list(request: TodoSourceListRequest): Promise<TodoSourcePage>
  /** Sets the item's done state or its time; resolves false when it was not changed. */
  update?(itemId: string, patch: TodoSourcePatch): Promise<boolean>
  /** Shows the item in its own plugin; resolves false when it no longer exists. */
  open(itemId: string, options?: { newTab?: boolean }): Promise<boolean>
}

/** Upper bounds a consumer enforces on what a provider sends. */
export const TODO_ITEM_SOURCE_LIMITS = { items: 2000, text: 512, note: 4000, iconPath: 8192 } as const

const text: InteropValueSchema = { type: 'string' }
const flag: InteropValueSchema = { type: 'boolean' }
const icon: InteropValueSchema = { type: 'object', required: ['viewBox', 'path'], properties: { viewBox: text, path: text } }
const item: InteropValueSchema = {
  type: 'object',
  required: ['id', 'title', 'date'],
  properties: { id: text, title: text, date: text, endDate: text, startTime: text, endTime: text, completed: flag, note: text, group: text, icon, readOnly: flag, schedule: text }
}
const integration: InteropValueSchema = {
  type: 'object',
  required: ['name'],
  properties: { name: text, description: text, icon, localized: { type: 'object', properties: {}, additionalProperties: true } }
}

export const TODO_ITEM_SOURCE_V1 = resolveInteropContract({
  id: 'todo.itemSource', kind: 'service', version: '1.1.0', cardinality: 'many',
  wire: {
    metadataKeys: ['integration'],
    value: {
      type: 'object',
      required: ['integration', 'list', 'open'],
      properties: { integration, list: { type: 'function' }, update: { type: 'function' }, open: { type: 'function' } }
    },
    serviceCalls: {
      list: {
        args: { type: 'tuple', items: [{ type: 'object', required: ['limit'], properties: { limit: { type: 'number' } } }] },
        result: { type: 'object', required: ['items', 'revision'], properties: { items: { type: 'array', items: item, maxItems: TODO_ITEM_SOURCE_LIMITS.items }, revision: text } }
      },
      update: {
        args: { type: 'tuple', items: [text, { type: 'object', properties: { completed: flag, date: text, endDate: text, startTime: text, endTime: text } }] },
        result: flag
      },
      open: {
        args: { type: 'tuple', minItems: 1, items: [text, { type: 'object', properties: { newTab: flag } }] },
        result: flag
      }
    }
  }
}) as InteropContract<TodoItemSource, 'service'>

export const TODO_ITEM_SOURCE_REVISION_V1 = resolveInteropContract({
  id: 'todo.itemSourceRevision', kind: 'state', version: '1.0.0', cardinality: 'many',
  wire: { value: { type: 'number' } }
}) as InteropContract<number, 'state'>
