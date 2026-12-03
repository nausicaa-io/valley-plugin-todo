# To-Do integration rules

- Read `README.md` and the workspace plugin skill before changes.
- Keep task mutations in the backend domain owner. UI actions, undo, and Workflow use that writer through the SDK; do not reintroduce renderer dataset writes.
- Publish Workflow task events only after committed document changes. Carry scoped host causation and preserve uncertain outcomes after commit failures; never automatically retry them.
- A failed event delivery must not undo the success or undo registration of an already committed UI save. Report delivery separately; Workflow actions retain their uncertain-outcome semantics.
- Preserve document revisions, relationships, status history, and completion-transition semantics. Verify `tests/domain.test.ts` and `tests/workflow.test.ts` with affected UI tests.
- Keep integrations behind public SDK contracts, with no app-internal imports or access to another plugin's source or files.

- Notification schedules and completion handling belong to the backend. Calendar/To-Do reminder offsets preserve Off, explicit choices and absolute reminders; date-only items require an explicit time. Persist occurrence recovery before notification and never replay a missed alarm or timer. Pomodoro recovery advances once into a paused phase. The host owns notification audio; UI sound players are for previews only.

- Reminder dataset version changes include explicit additive migrations and an existing-database preservation check; fresh-realm tests alone do not validate rollout.

- Visual checks of To-Do dialogs and tiles include hover and focus states: hover every card, tile and row with a hover-only control (remove ×, actions) and confirm the control sits fully inside its container and the dialog never clips it.
- A new key in a saved settings object needs a matching property in `config.json` → `settingsSchema` (the `statuses` schema has `additionalProperties: false`): the host rejects the whole save otherwise, and `void api.settings.set(...)` hides the rejection. `tests/statusSchema.test.ts` checks the statuses keys; verify a changed setting by reading `.valley/plugins/data/todo/config.json` after the live click, not only by the screen.
- Status icons come only from To-Do's own folder `.valley/assets/icons/todo-icon/` (bundled outline set in `assets/todo-icon/`, seeded without overwriting); never borrow another owner's icon folder such as the Markdown `task-icon`.
- List order has one definition: the comparators in `src/model/sort.ts` and `src/model/sections.ts`. The Rust kernel (`src/wasm`, loaded through `api.wasm`) must give exactly their order, ties included; change both together and keep `tests/orderKernel.test.ts` (it loads the built `runtime/assets/order.wasm`) comparing them. A new sortable field needs its numeric key in `src/model/orderKeys.ts` only if the key orders exactly as the stored text does; otherwise that order stays in TypeScript.
- A changed crate has a new digest: put the one `npm run build` names into `config.json` → `runtime.wasm[0].sha256`, and install `runtime/assets/` with the rest of `runtime/`. A test that mounts the plugin with the full `config.json` serves the module (`loadPackageWasm`), or the unexpected console warning fails it.
- Dead styles are removed by rule, not by eye: a `todo-*` class is dead only when no component sets it, literally or through one of the template prefixes (`todo-st-`, `todo-priority-`, `todo-swipe-`, `todo-table-`, `todo-icon-`, `todo-smart-chip`). Re-pin `tests/stylesHash.test.ts` only after checking that every remaining rule is unchanged.
- A change to a To-Do-only group (colour, name, place) shows at once, like a shared group's (15 Nov): `setLocalGroups` shows the new groups before the settings round trip returns. Never make a group editor wait for `api.settings` to echo a change before repainting; verify a colour pick against the shared editor on the same page.
- Items other plugins list through `todo.itemSource` (28 Nov) are read-only in To-Do (only Calendar moves them, through the provider's `update` with the 1.1.0 time patch when the item carries `schedule`; Calendar's Open in To-Do reveals the row in To-Do, never the provider's plugin): every writer path (`src/data/client.ts`, `src/data/undo.ts`, the controller's patch and delete) refuses ids starting with `ext:`, their done state changes only through the provider's `update`, and a click opens them in their plugin. Keep `src/integrations/todoItemSourceContract.ts` byte-identical with each provider's copy (Cortex: `Plugins/mavt/quiz/src/todoItemSourceContract.ts`) and every new key optional.

## Decisions

### Tasks and notes

- No subtasks or nesting: every task is independent. Never reintroduce embedded task cards, parent selectors, nesting commands or cascading completion/deletion; preserve existing task content.
- Task rows order title, description, details/tags, then attachments; only the title reserves width for actions. Virtualize each group by its own task count.
- Notes are plain text everywhere (12 Nov): edited in a native textarea and shown as written in rows, the table and the edit sheet, with no Markdown rendering, preview toggle or link chips. Keep existing note text unchanged. To-Do keeps its own location field and map.
- Item editors open in plugin-owned modals from every surface; never embed edit forms in right-sidebar Properties or route editing through `showProperties` (the Task tab stays read-only). The edit dialog keeps one stable scrolling body, and its Cancel restores every field to its state when the sheet opened.
- Date and time pickers are the SDK's shared ones (SDK 8.2.0+): the bare `api.ui.settings.DateTimePicker` (date mode, `autoFocus`) with `TimeField` inside the table Due popover and the sheet's Schedule popover, and `api.ui.pickDateTime` where a click only picks a day (new-row Due, swipe Date); never a plugin-drawn calendar or a native date input. Due popovers are 272px and Schedule 280px so the Sunday column and Today stay visible. Verify a picked day and time in the table Due popover, the new row and the sheet's Schedule chip (Start time, End time), and that Cancel restores them.
- The detail Properties controls share one aligned width without clipped edges; Schedule uses clearly labeled Start time and End time fields with matching heights and spacing.

### Main table

- Body rows are exactly 37px including their line. The first column is the left sidebar's status check (click completes, long press lists statuses), then Title, Due, Priority, Group and Notes by default; the column picker shows and reorders the others and uses the header names.
- The first plain click on a row only selects it (17 Nov): the row is marked, the right sidebar turns to the Task tab, and ↑/↓ move the selection through the whole list (turning the page); Escape or a click on empty table space clears it. Cmd/Shift-click selects several for bulk actions.
- A click on a cell of the selected row edits in place (Title inline; Due, Group, Notes, Location and Tags in a small editor; Priority as a menu) and never opens Calendar. The status check and the flag are switches that act on the first click; double-clicking the title opens the full editor.
- Editable cells keep the existing look: the cell itself is the click target, with no added hover fills, boxes, borders or spacing.
- The Group column names a subgroup behind its main group ("Valley · Plugins", `groupPathLabel`) and sorts by that name.
- Rows end without a three-dot button and without a flag (14 Nov): a flag shows only in the Flagged column, never in the trailing cell when that column is hidden. Row actions are on the right-click menu, and the trailing cell is plain and not sticky, so it never covers the last column.
- Filter popovers lead with the icon at the edge and put the tick at the end of the row, without a Clear filter row. Header filters and footer controls are borderless icon or plain-text controls, never dashed or outlined buttons; header filter buttons are icon-only, never with counts such as `5/7`. The page header has no reset-filters button beside Priority.
- Each + adds another empty row on top of the others and focuses its title: Enter adds and keeps the row, pasted lines become one task each, Escape closes unsaved. Leaving a titled row (a click elsewhere, another +, focus moving on or the tab closing) saves it with every field it was given, without Enter (17 Nov); a row left without a title disappears unsaved even when other fields are filled. An unsaved row never stays behind looking like a saved task (it was read as a saved task and as a broken Group sort).
- Only one row is blue at a time: the row being typed in, or an existing row whose cell or title is being edited (same blue); the edited cell's outline is square, and the blue reaches the right edge of the row.
- The main tab is titled after the open list (`setMainTabTitle`, with `keepTabIcon: true` in `config.json` so the icon stays; never cleared on unmount, since the host unmounts hidden tabs' views), and the header row carries no title. ⌘-click or middle click on list tiles, groups and the sidebar's open-page button opens that list in a new tab.
- Never open the large detail modal automatically after creating a task.

### Statuses

- To do and Completed stay first and keep their own icons (not clickable, no picker). Their counts-as-done check is locked (disabled; To do off, Completed on) and they have no Show switch or trash; they can only be renamed, recoloured and given strikethrough.
- Other statuses take an icon from `.valley/assets/icons/todo-icon/`, drawn as a disc in the status colour with the symbol cut out, like the built-in glyphs.
- The add-status row matches a status row (icon, name, strikethrough, colour, done, show) with + in the trash column.
- Status names are user text, so a rename is never translated.
- Statuses in the Hide list stay visible and editable in Settings; never apply the shared `.hidden` utility to those rows.
- Settings reorder markers share one exact midpoint per gap without a native handle drag ghost; verify Groups insertion markers from both adjacent rows against the actual gap midpoint inside the sandboxed settings.

### Settings and groups

- Settings has two sub-pages (13 Nov): Lists and statuses (the smart lists, then the statuses, on one page) and Groups.
- Groups starts with two switches, Shared groups and To-Do-only groups (`useSharedGroups`, `useLocalGroups`, both on by default), then the shared editor and the To-Do-only editor, each shown only while its switch is on. A kind that is off is not offered or listed anywhere in To-Do; tasks keep their saved group and its colour, and shared-group usage is still reported in full. The shared editor is titled Shared groups (host text `settings.preferences.groups`), never just Groups.
- Menus that list groups (Move to group, New todo in…, the table's and the edit sheet's group pickers) show the main groups first, in To-Do's order; a group with subgroups is one row with a chevron whose submenu starts with the group itself and then lists its subgroups (`groupMenuItems` in `src/ui/TodoMenu.tsx`). Never one flat column of every group and subgroup (14 Nov).

### Left sidebar

- The list of groups is titled Groups, not My Lists (14 Nov). Every row keeps a slot for the fold chevron at its left, inside the row and its hover, so the dots of groups with and without subgroups line up and a subgroup sits one step further in; never a chevron hanging outside the row. Hovering the chevron lights the whole row. Folded groups are saved in the hidden `collapsedGroups` setting.
- The Groups title carries the Files header's expand all / collapse all button (`panel-tool-btn`; chevrons-down-up while a group is open, chevrons-up-down when all are folded) at its far end.
- Rows drag to a new place with the shared insertion line, drawn where the group will land. Any group goes anywhere at the top level: that order is To-Do's own (hidden `groupOrder` setting, shared and To-Do-only groups in one sequence, applied to every To-Do group list) and never changes the shared registry's order.
- The row is the drag handle, so the level never depends on where it is grabbed: dragging more than 20px to the right asks for a subgroup, to the left for the top level, otherwise the group keeps its level. A subgroup's group and place are saved by the owner (shared registry via `api.sharedState.mutateGroup`, or `localGroups`); a group never becomes a subgroup of the other kind (such a drop lands after that group's subgroups). A drop after a folded group lands after its hidden subgroups; a drop in the gap between rows or on the title lands where the line last showed.
- Shift-click adds or removes exactly the clicked list from the selection, never a range.
- Rows keep the details under the title in fixed, non-wrapping lines (13 Nov), in compact and comfortable view: first the date (red while overdue and not done) with its time and reminder, then the group directly after them, never pushed to the right edge; second status, priority and place; third, in comfortable view, the tags, each a small bubble that puts `#tag` into the To-Do search when clicked. The flag stays at the right of the title and the priority marks in the title.
- Adding from the left sidebar opens the compact inline composer: title, optional notes/tags and small schedule controls. It opens with its date and time fields shown; the calendar chip folds them (14 Nov).
- The header's filter is one icon button showing the icon of the current choice (All, Completed or To do: three different icons) and opening a dropdown with those three rows, each with its icon; no segmented popover, no group list and no "Status: …" chip under the smart lists (14 Nov).

### Right sidebar

- To-Do has no right-sidebar panel of its own (3 Dec): the list of to-dos linked to the open note or file (`todo.file`) is removed completely, with its settings, texts and styles. Never bring back a `right_sidebar` slot; only the Properties tabs below remain, and only for To-Do's own page.
- Properties has three tabs: Info, Task and Groups (Task since 17 Nov; Info and Groups since 14 Nov).
- Task (`todo.task`, Remix `RiCheckboxCircleFill` as a data-URI icon) shows the row selected in the main table, read-only, in this order: bold title, date and time, note as written, then status, priority, the flag as its icon alone (never the word) and the group, then the address as the link that opens the place (no separate "Show on map" link), the map, tags, links and, last, the attachments.
- The map is To-Do's own: OpenStreetMap tiles read by the backend through `api.network` (`map.tile`, host `tile.openstreetmap.org` in `config.json` permissions, a User-Agent that names the plugin; CARTO raster tiles answer with an "API key required" watermark), dimmed by a CSS filter in Dark, dragged to pan, zoomed with + and − and a pinch while the plain wheel scrolls the sidebar, credited "© OpenStreetMap contributors".
- Groups carries the host `group` icon and lists only the groups: dot, name, total and chevron, opening to the counts by status, a subgroup one step in, no View/Tasks/status summary above. It fills the sidebar and scrolls in the SDK ScrollPanel (`data-plugin-widget-layout="fill"`), never cut off.
- Info lists the open list's facts as plain key/value rows below Footer details (counts by state, due dates, priority, status, the number of groups, tags, next due, last change), without an Estimated time row and without a row per group name.

### Verification

- Sidebar fixes verify both Properties panels, full-height lists, full-item hover/click targets and padded filter/sort popovers in the sandboxed Electron UI. After a sandbox layout change, confirm in the restarted development app that To-Do fills the live sidebar before reporting a height fix.
