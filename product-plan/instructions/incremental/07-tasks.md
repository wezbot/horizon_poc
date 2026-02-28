> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# Milestone 07 — Tasks

## Goal

Implement the Tasks section: one-off assignments to agents on a Kanban board, with drag-and-drop status updates, a per-agent view, and a task templates system.

## Components

```tsx
import { TaskBoard, TaskDetail } from './sections/tasks/components'
```

## Sample Data

```tsx
import data from './sections/tasks/sample-data.json'

// Board view
<TaskBoard
  tasks={data.tasks}
  templates={data.templates}
  agents={data.agents}
  onSelectTask={(id) => setSelectedTaskId(id)}
  onStatusChange={(id, status) => updateTaskStatus(id, status)}
  onCreateTask={() => setSelectedTaskId(null)}
  onUseTemplate={(id) => prefillFromTemplate(id)}
  onEditTemplate={(id) => editTemplate(id)}
  onDeleteTemplate={(id) => deleteTemplate(id)}
/>

// Detail view
<TaskDetail
  task={selectedTask}  // null for new task
  agents={data.agents}
  onSave={(payload) => saveTask(payload)}
  onSaveAsTemplate={(id) => saveAsTemplate(id)}
  onDelete={(id) => deleteTask(id)}
  onCancel={() => setSelectedTaskId(undefined)}
/>
```

## Types

See `sections/tasks/types.ts` for all TypeScript interfaces.

## Acceptance Criteria

### TaskBoard
- [ ] Two tabs: Tasks and Templates
- [ ] View toggle: "All Agents" (4 status columns) and "Per Agent" (1 column per agent)
- [ ] All Agents board: Scheduled, Queue, In Progress, Done columns with colored headers
- [ ] Each column shows task count badge; empty column shows "No tasks" placeholder
- [ ] Per Agent board: one column per agent with tasks sorted (active before done)
- [ ] Task cards show: priority pill, title, agent avatar+name, due date (red if overdue)
- [ ] Cards are draggable; dropping in a column calls `onStatusChange(id, status)`
- [ ] Drop zones highlight on drag-over
- [ ] Clicking a card calls `onSelectTask(id)`
- [ ] "New Task" calls `onCreateTask()`
- [ ] Templates tab: table with Use/Edit/Delete actions for each template
- [ ] Horizontal scroll with custom scrollbar on Kanban views

### TaskDetail
- [ ] Breadcrumb back calls `onCancel()`
- [ ] Title, description, agent dropdown, status dropdown
- [ ] Priority selector: three styled buttons (High/Medium/Low)
- [ ] Due date picker
- [ ] "Save as Template" shown only for existing tasks; calls `onSaveAsTemplate(id)`
- [ ] "Delete Task" shows inline confirmation before calling `onDelete(id)`
- [ ] Cancel / Save buttons call respective callbacks

## UI Tests

See `sections/tasks/tests.md` for full UI behavior specs.
