# To-Do

## Tasks that live beside your notes

Plan your tasks beside your notes: smart lists, nested groups, statuses and reminders in one table, with dated tasks in Calendar and live task lists in your notes.

![All tasks sorted into overdue, today, upcoming and someday, with one task open in the sidebar](gallery/dark/tasks.png)

## Everything due, in one table

The To-Do page sorts your tasks into **Overdue**, **Today**, **Upcoming** and **Someday**, each row with its date, priority, group and notes. The sidebar keeps the smart lists **Scheduled**, **Today**, **This Week**, **Flagged**, **All** and **Completed** in view with their counts. Select a row and the **Task** tab of the right sidebar shows its status, tags and linked notes.

Add a task with **New todo** and type the date and priority with it: `@today`, `@tomorrow` or `@2026-12-31`, and `!`, `!!` or `!!!` for low, medium or high priority. Search with **Search todos… (#tag)** by text or tag.

## Groups and statuses

![Tasks filtered to one group, with nested groups and their totals](gallery/dark/groups.png)

Sort tasks into groups and subgroups, each with its colour. A click on a group in the sidebar shows only its tasks, and the **Groups** tab totals every group. Besides **To do** and **Completed**, a task can be **In Progress**, **Waiting**, **On Hold**, **Delegated**, **Deferred** or **Canceled**; rename these, add your own with an icon, or switch them off.

## Planned in Calendar

![Dated tasks in the calendar week next to the To-Do sidebar](gallery/dark/calendar.png)

Dated tasks appear in Calendar next to your events: tasks with a time in the week grid, the others in the all-day row. Drag a task in Calendar to move it, and tick it there to complete it. A task with a time reminds you 10 minutes before it starts, with **Mark complete** and **Snooze**, also when every window is closed.

## Task lists in your notes

![A weekly review note with two live task lists from todo code blocks](gallery/dark/codeblock.png)

A `todo` code block lists tasks by tag, status or due date inside any note. Ticking a checkbox there completes the real task, and the block's header opens the To-Do page.

## How it fits

- **Your data stays in your realm.** Tasks, tags, links, attachments and their history are saved in `.valley/plugins/data/todo/data.sqlite`, settings in `.valley/plugins/data/todo/config.json`.
- **Shared or private groups.** Use the realm's shared groups, which Calendar, Contacts and Workspace use too, To-Do-only groups, or both.
- **Items from other plugins.** Plugins that list dated items in To-Do, such as Cortex, show them beside your tasks with their own icon; choose which under Settings → To-Do → **Plugins**.
- **Workflow and the terminal.** The Workflow plugin can create, update and complete tasks and react when one is created, edited or completed. `valley todo` does the same from a terminal.
- **Network.** The only network use is map tiles from `tile.openstreetmap.org` for a task's place in the **Task** tab.

[repository]: https://github.com/nausicaa-io/valley-plugin-todo
