<p align="center">
  <img src="gallery/icon.svg" width="80" height="80" alt="">
</p>

<h1 align="center">To-Do</h1>

<p align="center">
  Plan your tasks beside your notes: smart lists, nested groups, statuses and reminders in one table, with dated tasks in Calendar and live task lists in your notes.
</p>

<p align="center">
  <a href="https://github.com/nausicaa-io"><img src="https://img.shields.io/badge/Valley-plugin-4163e4" alt="Valley plugin"></a>
  <a href="manifest.json"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fnausicaa-io%2Fvalley-plugin-todo%2Fmain%2Fmanifest.json&query=%24.version&label=version&color=4163e4" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/nausicaa-io/valley-plugin-todo?color=4163e4" alt="License"></a>
</p>

<p align="center">
  <a href="https://github.com/nausicaa-io"><img src="https://github.com/nausicaa-io.png?size=56" width="28" height="28" alt="" align="center"></a>&nbsp;
  A plugin for <a href="https://github.com/valley-app">Valley</a> by <a href="https://github.com/nausicaa-io">nausicaa</a>
</p>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/tasks.png">
  <img src="gallery/light/tasks.png" alt="All tasks sorted into overdue, today, upcoming and someday, with one task open in the sidebar">
</picture>

## Everything due, in one table

The To-Do page sorts your tasks into **Overdue**, **Today**, **Upcoming** and **Someday**, each row with its date, priority, group and notes. The sidebar keeps the smart lists **Scheduled**, **Today**, **This Week**, **Flagged**, **All** and **Completed** in view with their counts. Select a row and the **Task** tab of the right sidebar shows its status, tags and linked notes.

Add a task with **New todo** and type the date and priority with it: `@today`, `@tomorrow` or `@2026-12-31`, and `!`, `!!` or `!!!` for low, medium or high priority. Search with **Search todos… (#tag)** by text or tag.

## Groups and statuses

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/groups.png">
  <img src="gallery/light/groups.png" alt="Tasks filtered to one group, with nested groups and their totals">
</picture>

Sort tasks into groups and subgroups, each with its colour. A click on a group in the sidebar shows only its tasks, and the **Groups** tab totals every group. Besides **To do** and **Completed**, a task can be **In Progress**, **Waiting**, **On Hold**, **Delegated**, **Deferred** or **Canceled**; rename these, add your own with an icon, or switch them off.

## Planned in Calendar

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/calendar.png">
  <img src="gallery/light/calendar.png" alt="Dated tasks in the calendar week next to the To-Do sidebar">
</picture>

Dated tasks appear in Calendar next to your events: tasks with a time in the week grid, the others in the all-day row. Drag a task in Calendar to move it, and tick it there to complete it. A task with a time reminds you 10 minutes before it starts, with **Mark complete** and **Snooze**, also when every window is closed.

## Task lists in your notes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/codeblock.png">
  <img src="gallery/light/codeblock.png" alt="A weekly review note with two live task lists from todo code blocks">
</picture>

A `todo` code block lists tasks by tag, status or due date inside any note. Ticking a checkbox there completes the real task, and the block's header opens the To-Do page.

## How it fits

- **Your data stays in your realm.** Tasks, tags, links, attachments and their history are saved in `.valley/plugins/data/todo/data.sqlite`, settings in `.valley/plugins/data/todo/config.json`.
- **Shared or private groups.** Use the realm's shared groups, which Calendar, Contacts and Workspace use too, To-Do-only groups, or both.
- **Items from other plugins.** Plugins that list dated items in To-Do, such as Cortex, show them beside your tasks with their own icon; choose which under Settings → To-Do → **Plugins**.
- **Workflow and the terminal.** The Workflow plugin can create, update and complete tasks and react when one is created, edited or completed. `valley todo` does the same from a terminal ([CLI.md](CLI.md)).
- **Network.** The only network use is map tiles from `tile.openstreetmap.org` for a task's place in the **Task** tab.

## Settings

Settings → To-Do, with the pages **Lists and statuses**, **Groups** and **Plugins**:

| Setting | What it does | Default |
| --- | --- | --- |
| **Date breakdown** | Organizes the narrow To-Do panels by month, calendar week or day. | **Monthly** |
| **Default reminder** | **Off**, or **Custom** with **Time before (hh:mm)**; used for tasks with a time unless a task sets its own. | **Custom**, `00:10` |
| **Smart lists** | Reorder, colour or switch off each smart list. | All six shown |
| **Statuses** | Rename, recolour, reorder, add or switch off statuses; **To do** and **Completed** always stay. | Eight built-in statuses |
| **Shared groups** | Groups that Calendar, Contacts and Workspace use too. | On |
| **To-Do-only groups** | Groups that exist only in To-Do. | On |
| **Plugins** | Which plugins' items appear in To-Do. | All shown |

## Commands

**Open To-Do page** runs from the command palette. The other commands run from the Valley CLI as `valley todo <command>` ([CLI.md](CLI.md)). None has a default shortcut.

| Command | What it does |
| --- | --- |
| **Open To-Do page** | Opens the To-Do page. |
| **To-Do: Add a task** | Adds a task with a title and optional priority, date, note and tags. |
| **To-Do: List tasks**, **To-Do: Search tasks** | Lists tasks by date, status or priority, or searches titles, notes and `#tags`. |
| **To-Do: Complete a task**, **To-Do: Reopen a task**, **To-Do: Set task status** | Changes a task's status. |
| **To-Do: Edit a task**, **To-Do: Delete a task** | Changes a task's fields or deletes it. |
| **To-Do: List groups** | Lists the groups. |

## To-Do in a note

````markdown
```todo
tag: #harbor
status: open
due: week
limit: 8
```
````

A `todo` block takes `tag`, `status` (`open`, the default, `completed` or `all`), `due` (`today`, `week` or `overdue`) and `limit` (10 by default); Settings → Markdown → Code blocks lists ready examples.

## Troubleshooting

- **The map in the Task tab stays empty.** Map tiles load from `tile.openstreetmap.org` and need a network connection; the address link still opens the place.

---

## About this repository

Structured task manager with smart lists, multi-group filters, statuses, swipe actions, and timestamped activity.

This repository owns the plugin’s interface, behavior, dependencies, schemas, tests, translations, and compiled releases. It uses Valley manifest API 5 and the injected SDK 8.7 (vendored `@valley/plugin-sdk` 8.7.1, `@valley/plugin-tools` 6.1.0).

This is an external plugin and is not bundled with Valley. An installed copy lives in the realm's `.valley/plugins/packages/github/todo/` (installed from GitHub) or `.valley/plugins/packages/local/todo/` (installed from a local package). Core and external installations run with the same sandbox, permissions, and SDK/IPC contract. Ordinary realm documents and saved plugin data (`.valley/plugins/data/todo/`) keep their existing locations.

## Installation

To-Do is an external plugin published from this repository. Once it is listed in the Valley Community marketplace, open Settings → **Plugins** → **Community**, find To-Do with **Search community**, open it and choose **Install**. Removing it with **Remove installation** keeps its saved data.

## Package

- `manifest.json`: readable English identity, version, and paired `author` / `authorUrl` arrays.
- `config.json`: runtime entry points, permissions, contributions, and storage declarations.
- `src/`: plugin source. `index.tsx` (UI) and `backend/index.ts` (backend) are the build entry points.
  - `domain/`: task records, validation, dataset ids and the writer the backend owns; no React.
  - `backend/`: backend registration, Workflow provider, reminders, the `completedAt` backfill and status icons.
  - `data/`: UI reads, the incremental task list, the backend RPC client and undoable writes.
  - `model/`: views, sorting, sections, search, dates, groups and the status model; `orderKeys.ts` and `orderKernel.ts` feed the Rust order kernel.
  - `state/`: settings-backed stores, the list controller, the shared visible-task filter and host-state hooks.
  - `ui/` (with `ui/table/`, `ui/panel/` for the sidebar's composer, Groups list and popovers, and `ui/settings/` with one file per settings section), `commands/`, `integrations/` (Calendar source, other plugins' item sources, Footer details, reminder clicks) and `styles/`.
  - `wasm/`: the Rust crate of the order kernel (`order.rs` holds the comparisons, `lib.rs` the exports; `abi/` is the vendored Valley module ABI).
- `locales/`: English, German, Spanish, French, and Simplified Chinese catalogs.
- `tests/`: package-owned checks using the portable SDK testkit.
- `runtime/`: compiled installation artifact, including the package’s locale catalogs and `runtime/assets/order.wasm`.
- `vendor/`: pinned SDK, testkit, and build-tool archives for independent development.

The package’s `manifest.name` and `manifest.description` catalog entries translate its identity, including while disabled. Missing translations fall back to this package’s English catalog. A plugin never falls back to Valley’s catalog or another plugin’s catalog.

## Development and releases

Use Node 24.19.0 and npm 11.17.0, and Rust from `rustup` (the toolchain pinned in `rust-toolchain.toml`) with binaryen's `wasm-opt` at the version plugin-tools names. From this repository, run:

```sh
npm ci
npm run check
```

The check validates types and package boundaries, builds the order kernel twice and requires identical bytes, rebuilds `runtime/`, and runs the package tests. It requires no Valley source checkout. A changed kernel has a new digest: put the one the build names into `config.json` → `runtime.wasm[0].sha256`. The crate's own unit tests run natively with `RUSTFLAGS="" cargo test --target <host triple>` in `src/wasm/` (the wasm linker flags in `.cargo/config.toml` do not apply to a native build). Keep the rebuilt runtime, locale files, dependency lock, and vendored tools with each release. Increment the package and manifest versions together.

Valley release maintainers explicitly import the compiled artifact into the application’s `plugins.lock.json`; building Valley does not build or read this repository. All privileged work uses declared SDK capabilities, authenticated IPC, and explicit grants. Disabling or unloading the plugin releases its subscriptions and resources.

## List order

Long lists (32 to 100,000 tasks) are sorted and split into Overdue, Today, Upcoming, Someday and Completed by the Rust kernel in `src/wasm`, loaded through `api.wasm` when the plugin starts. TypeScript hands it nine numbers per task: due date, start time, priority, flag, completion, created, updated, completion time and the title's place in the collation order. The numbers are cached per record, and the title index is kept between sorts, so a new or renamed task costs one binary search instead of a collation sort of every title. The comparators in `model/sort.ts` and `model/sections.ts` remain the definition of every order: they sort short lists, lists the kernel has not loaded for yet, and any list holding a value outside the canonical shapes (`YYYY-MM-DD`, `YYYY-MM-DDTHH:MM`, `HH:MM`, `toISOString` instants). `tests/orderKernel.test.ts` loads the built module and requires the same order from both for every field, direction and section, ties included.

Selected-task reads in version 3.1 query only that task and its relationships, retain complete paginated history, and coalesce concurrent reads. List ordering uses Set membership while preserving the existing stable display order. Ordinary completion timelines retain their existing status-history semantics.

A task's schedule has a start and an end. The start is its date (`dueDate`) with an optional start time; the end is an optional end time on the same day or, with an end date (`endDate`, tasks dataset v5), a later day and time, so a task can run from Monday 14:00 to Wednesday 11:00. The Schedule popover of the edit sheet and the table's Due cell pick both: Start and End each choose their day in the one calendar panel and their time below it. Moving the start date (swipe, menu, Calendar drag) moves the end date with it; a task is overdue only after its last day. Calendar receives the span as one item (`date`, `endDate`, `startTime`, `endTime`) and draws it as one block across the days it covers. List sections still sort a span by its start day.

The left sidebar's Groups section folds as a whole from the chevron beside its expand all / collapse all button (`groupsSectionCollapsed`).

Settings → To-Do holds the Display and Reminders sections and has three pages: Lists and statuses (the smart lists, then the statuses), Groups and Plugins. Groups starts with two switches, Shared groups (`useSharedGroups`) and To-Do-only groups (`useLocalGroups`), both on by default. The shared editor edits the realm registry used by Calendar and other plugins; the To-Do-only editor edits the `localGroups` setting. Each editor shows only while its switch is on. A switched-off kind is not offered or listed anywhere in To-Do, while tasks keep their saved group, its name and its colour, and shared-group usage is still reported to the host. Single-click anywhere on a dated task opens Calendar; double-click opens the task editor. Undated tasks open the editor. Status controls and links retain their own actions.

In the main table the first click selects a row, and ↑ and ↓ move the selection; a click on a cell of the selected row edits it. The right sidebar's Task tab (`todo.task`) shows the selected task read-only: title, date, note, status, priority, flag and group, the address (the link that opens the place), a map, tags, links and attachments. The map is drawn from OpenStreetMap tiles that the backend reads through `api.network` (`map.tile`); `config.json` declares `tile.openstreetmap.org` as the package's only network host. A new table row with a title is saved when it is left, without Enter; a row without a title is dropped. The Group column names a subgroup behind its main group ("Valley · Plugins").

Tasks are independent. New todo (the + button) opens a compact inline editor in the left sidebar, including when the main page is active. Enter saves the task and keeps the editor ready for another; notes, tags, date, time, location, and flag are optional. Creation never opens the detail modal.

## Items from other plugins

Other plugins can list dated items in To-Do through the plugin-owned interop contract `todo.itemSource` 1.1.0 (service) with `todo.itemSourceRevision` 1.0.0 (state, a number the provider raises when its items change). The contract file, `src/integrations/todoItemSourceContract.ts`, is byte-identical in every providing repository. An item has an id, a title, a day (`date`) and optionally a last day (`endDate`), start and end times, a done state (`completed`), a note, a shared group name, an icon, `readOnly` and, since 1.1.0, `schedule` (`date`, `datetime` or `range`: the time `update` can write); the provider names itself through `integration` (name, description, icon, translations) and offers `list`, optionally `update(itemId, patch)`, and `open(itemId)`. A patch is `{ completed }` or, since 1.1.0, the item's whole new time `{ date, endDate?, startTime?, endTime? }` (a key left out is cleared); the provider resolves false for a time the item cannot hold. Items with a `schedule` reach Calendar movable: a drag or resize in Calendar's week grid goes to the provider's `update`, the row and Calendar show the new time at once and go back when the provider refuses. In To-Do they stay read-only. In Calendar's item menu, Open in To-Do shows the row in To-Do's sidebar (the Plugins list of its provider, or Completed) and Open in <plugin> opens it in its own plugin; Calendar offers no Delete for them.

To-Do shows these items in every list, the main table and the right sidebar's Task tab beside its tasks, marked with the providing plugin's icon, and never saves them: the task writer refuses their ids (`ext:<plugin>:<item>`). Their check ticks only through the provider's `update`; a click (a double-click in the table) opens them in their plugin, and their right-click menu also opens their day in Calendar; swipe, menus, cell editors and the edit sheet do not touch them. The Plugins button (Valley's plugins glyph) in the To-Do page header and in the sidebar header (each row: the plugin's name shows only its items, the eye hides them), and the Plugins section under Groups in the left sidebar (icon, open items, eye; a click shows only that plugin's items, the same row again everything, Shift-click adds or removes one; it folds from its title chevron, `pluginsSectionCollapsed`), and Settings → To-Do → Plugins (a description, then one card per providing plugin with its version, author, description, a gear that opens its settings and a switch) list the providing plugins with an eye or switch each, all one setting; a hidden plugin's items (setting `hiddenItemSources`) leave the lists and what To-Do sends to Calendar. While To-Do is a Calendar source it forwards the visible items to Calendar with their namespaced ids and their plugin's icon; Calendar moves and resizes the ones whose provider gives a `schedule` (see above), the others are read-only there. With each such item To-Do sends `editableTimes` (`day`, `start` or `range`, from its `schedule`), so Calendar draws no end edge on an item that cannot store an end, such as a Cortex Date and time cell. Cortex (the Quiz plugin) lists the dated weeks of its Exercises tables this way.

## Workflow integration

The backend publishes `workflow.provider` version `1.0.0` through the injected SDK. Actions create, get, list, update, and complete tasks. Triggers report task creation, edits, and transitions to completed. Trigger data contains `record`; use Workflow conditions to filter it. Status and date validation matches To-Do's domain rules.

The backend owns the serialized task writer for both the interface and Workflow. Revision-guarded document updates preserve relationship data, status history, and undo behavior. Events follow committed changes and carry the host's causal context. A Workflow action with a delivery failure after commit reports an uncertain outcome and must not be retried automatically. Interface saves retain their successful result and undo entry, with a separate event-delivery warning. Workflows require To-Do to be installed and enabled; no provider reads another plugin's files.

Task list already emits one execution item per task. No collection selector is declared; tags, reminders, URLs and attachments remain attributes of each task.

## When the backend runs

The To-Do backend starts on first use and stops after ten idle minutes. Reminders are scheduled with the host, which wakes the backend for its own notification occurrences, actions and rings, for changes of the `todo.tasks` dataset and its settings, system resume, and at local midnight (a host wake time) for the next day's pass.

## License

MIT — see [LICENSE](LICENSE).
