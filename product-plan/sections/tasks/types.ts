export type TaskStatus = 'scheduled' | 'queue' | 'in-progress' | 'done'

export type Priority = 'high' | 'medium' | 'low'

export interface Agent {
  name: string
  initials: string
}

export interface Task {
  id: string
  title: string
  /** Full description / prompt for the agent */
  description: string
  agentName: string
  agentInitials: string
  status: TaskStatus
  priority: Priority
  /** ISO date string (YYYY-MM-DD), or null if no deadline set */
  dueDate: string | null
  createdAt: string
  updatedAt: string
}

export interface TaskTemplate {
  id: string
  title: string
  description: string
  agentName: string
  priority: Priority
  /** ID of the task this template was saved from, or null if created standalone */
  savedFromTaskId: string | null
  createdAt: string
}

// ─── Board Props ──────────────────────────────────────────────────────────────

export interface TaskBoardProps {
  tasks: Task[]
  templates: TaskTemplate[]
  agents: Agent[]
  /** Called when the user clicks a task card to view/edit its detail */
  onSelectTask?: (taskId: string) => void
  /** Called when a task is dragged to a new status column */
  onStatusChange?: (taskId: string, status: TaskStatus) => void
  /** Called when the user clicks "New Task" */
  onCreateTask?: () => void
  /** Called when the user clicks "Use Template" on a template row */
  onUseTemplate?: (templateId: string) => void
  /** Called when the user clicks "Edit" on a template row */
  onEditTemplate?: (templateId: string) => void
  /** Called when the user clicks "Delete" on a template row */
  onDeleteTemplate?: (templateId: string) => void
}

// ─── Detail Props ─────────────────────────────────────────────────────────────

export interface TaskDetailProps {
  /** The task to display and edit. Null when creating a new task. */
  task: Task | null
  agents: Agent[]
  /** Called when the user saves the task (create or update) */
  onSave?: (task: Partial<Task>) => void
  /** Called when the user saves the task as a template */
  onSaveAsTemplate?: (taskId: string) => void
  /** Called when the user deletes the task */
  onDelete?: (taskId: string) => void
  /** Called when the user cancels and returns to the board */
  onCancel?: () => void
}
