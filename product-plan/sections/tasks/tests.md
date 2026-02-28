# Tasks — UI Behavior Specs

## Tab Navigation
- [ ] Two tabs: Tasks and Templates
- [ ] Active tab has an orange underline

## Tasks Tab — Board Views
- [ ] View toggle: "All Agents" and "Per Agent"
- [ ] Task count label shows total number of tasks

### All Agents View (Kanban)
- [ ] Four columns: Scheduled (blue), Queue (yellow), In Progress (orange), Done (green)
- [ ] Each column shows its task count badge
- [ ] Tasks render as cards in their respective column
- [ ] Empty column shows "No tasks" placeholder
- [ ] Horizontal scroll on narrow screens; custom scrollbar styling

### Per Agent View
- [ ] One column per agent that has at least one task
- [ ] Column header shows agent avatar (initials), name, and task count
- [ ] Tasks sorted: active statuses (Scheduled, Queue, In Progress) before Done
- [ ] Each task card shows a status badge (`showStatus = true`)

## Task Cards
- [ ] Show: priority pill, title, agent avatar + name, due date (if set)
- [ ] Overdue due dates render in red
- [ ] Cards are draggable; `onDragStart` fires when drag begins
- [ ] Clicking a card calls `onSelectTask(id)`
- [ ] Drag-and-drop to a different column calls `onStatusChange(id, newStatus)`
- [ ] Drop zone highlights when a card is dragged over it

## Templates Tab
- [ ] Table columns: Template, Agent, Priority, Date Saved, Actions
- [ ] "Use" calls `onUseTemplate(id)`
- [ ] "Edit" calls `onEditTemplate(id)`
- [ ] "Delete" calls `onDeleteTemplate(id)`
- [ ] Empty state when no templates exist

## New Task Button
- [ ] Calls `onCreateTask()`

## Task Detail Form
- [ ] Breadcrumb back button calls `onCancel()`
- [ ] Title (text input), Description/Prompt (textarea), Agent (dropdown), Status (dropdown)
- [ ] Priority selector: three buttons (High / Medium / Low) with color highlighting
- [ ] Due date input (date picker)
- [ ] "Save as Template" button only shown for existing tasks; calls `onSaveAsTemplate(id)`
- [ ] "Delete Task" shows confirmation inline before calling `onDelete(id)`
- [ ] Cancel calls `onCancel()`; Save calls `onSave(payload)`

## Dark Mode
- [ ] Kanban columns have readable headers and card backgrounds in dark mode
- [ ] Drop zone highlight is visible in dark mode
- [ ] Priority pills and status badges are legible
