# Tasks

The Tasks section handles one-off assignments sent to agents. Tasks live on a Kanban board organized by status (Scheduled → Queue → In Progress → Done) and support drag-and-drop reordering. A Templates tab lets users save and reuse common task definitions.

## Components

- **`TaskBoard`** — Kanban board with view toggle and templates tab. Accepts all data via `TaskBoardProps`.
- **`TaskDetail`** — Create/edit form for a single task. Accepts data via `TaskDetailProps`.

## Props

### TaskBoard

| Prop | Type | Description |
|------|------|-------------|
| `tasks` | `Task[]` | All tasks |
| `templates` | `TaskTemplate[]` | Saved task templates |
| `agents` | `{ name: string; initials: string }[]` | Agents for column headers |
| `onSelectTask` | `(id: string) => void` | Open task detail |
| `onStatusChange` | `(id: string, status: TaskStatus) => void` | Drag-and-drop status update |
| `onCreateTask` | `() => void` | Trigger new task form |
| `onUseTemplate` | `(id: string) => void` | Pre-fill new task from template |
| `onEditTemplate` | `(id: string) => void` | Edit template |
| `onDeleteTemplate` | `(id: string) => void` | Delete template |

### TaskDetail

| Prop | Type | Description |
|------|------|-------------|
| `task` | `Task \| null` | Existing task to edit, or `null` for new |
| `agents` | `{ name: string; initials: string }[]` | Agents for assignment dropdown |
| `onSave` | `(task: Partial<Task>) => void` | Save callback |
| `onSaveAsTemplate` | `(id: string) => void` | Save current task as template |
| `onDelete` | `(id: string) => void` | Delete callback |
| `onCancel` | `() => void` | Cancel / back callback |

## Sample Data

See `sample-data.json` for realistic mock data to use during development.

## Design Notes

- Two board views: "All Agents" (4 status columns) and "Per Agent" (1 column per agent)
- Drag-and-drop updates task status via `onStatusChange`
- Task cards show: priority pill, title, agent avatar+name, due date
- Overdue dates render in red
- Templates table shows title, agent, priority, date saved, and action buttons (Use / Edit / Delete)
