'use client'

import { useState, useRef } from 'react'
import type { TaskBoardProps, Task, TaskTemplate, TaskStatus, Priority } from './types'

// Design tokens — primary #FF6B2B, secondary #8B5CF6, Space Grotesk / JetBrains Mono
const C = {
  bg:            'var(--sd-bg)',
  elevated:      'var(--sd-elevated)',
  surface:       'var(--sd-surface)',
  border:        'var(--sd-border)',
  primary:       '#FF6B2B',
  secondary:     '#8B5CF6',
  textPrimary:   'var(--sd-text-primary)',
  textSecondary: 'var(--sd-text-secondary)',
  textDisabled:  'var(--sd-text-disabled)',
  error:         '#EF4444',
}

type BoardTab = 'tasks' | 'templates'
type BoardView = 'all' | 'per-agent'

const COLUMNS: { key: TaskStatus; label: string; color: string; bg: string }[] = [
  { key: 'scheduled',   label: 'Scheduled',   color: '#60A5FA', bg: 'rgba(59,130,246,0.07)'  },
  { key: 'queue',       label: 'Queue',        color: '#FCD34D', bg: 'rgba(245,158,11,0.07)'  },
  { key: 'in-progress', label: 'In Progress',  color: '#FF6B2B', bg: 'rgba(255,107,43,0.07)'  },
  { key: 'done',        label: 'Done',         color: '#4ADE80', bg: 'rgba(34,197,94,0.07)'   },
]

const STATUS_MAP = Object.fromEntries(COLUMNS.map(c => [c.key, c])) as Record<TaskStatus, typeof COLUMNS[number]>

const PRIORITY: Record<Priority, { label: string; color: string; bg: string }> = {
  high:   { label: 'High',   color: '#F87171', bg: 'rgba(239,68,68,0.12)'  },
  medium: { label: 'Medium', color: '#FCD34D', bg: 'rgba(245,158,11,0.12)' },
  low:    { label: 'Low',    color: '#A89FC0', bg: 'rgba(168,159,192,0.1)' },
}

function fmtDate(d: string | null): string {
  if (!d) return ''
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function isOverdue(d: string | null, status: TaskStatus): boolean {
  if (!d || status === 'done') return false
  return new Date(d + 'T23:59:59') < new Date()
}

// ─── Task Card ────────────────────────────────────────────────────────────────

function TaskCard({
  task,
  onSelect,
  onDragStart,
  showStatus = false,
}: {
  task: Task
  onSelect: () => void
  onDragStart: (id: string) => void
  showStatus?: boolean
}) {
  const p = PRIORITY[task.priority]
  const overdue = isOverdue(task.dueDate, task.status)
  const s = STATUS_MAP[task.status]

  return (
    <div
      draggable
      onDragStart={e => { e.stopPropagation(); onDragStart(task.id) }}
      onClick={onSelect}
      className="rounded-xl p-4 cursor-pointer select-none transition-all hover:-translate-y-0.5 active:scale-[0.98] group"
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
      }}
    >
      {/* Top row: priority (left) + open icon (right) */}
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-1.5">
          <span
            className="text-xs px-2 py-0.5 rounded font-semibold"
            style={{ background: p.bg, color: p.color }}
          >
            {p.label}
          </span>
          {showStatus && (
            <span
              className="text-xs px-2 py-0.5 rounded font-semibold"
              style={{ background: s.bg, color: s.color }}
            >
              {s.label}
            </span>
          )}
        </div>
        {/* Open / navigate icon */}
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          className="flex-shrink-0 transition-opacity opacity-30 group-hover:opacity-70"
          style={{ color: C.textSecondary }}
        >
          <path
            d="M2.5 10.5L10.5 2.5M10.5 2.5H5M10.5 2.5V8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Title */}
      <p className="text-sm font-semibold leading-snug mt-2 mb-5" style={{ color: C.textPrimary }}>
        {task.title}
      </p>

      {/* Bottom row: agent avatar + name (left), due date (right) */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{
              background: 'rgba(139,92,246,0.15)',
              color: C.secondary,
              border: '1px solid rgba(139,92,246,0.25)',
            }}
          >
            {task.agentInitials}
          </div>
          <span className="text-xs font-medium truncate" style={{ color: C.textSecondary }}>
            {task.agentName}
          </span>
        </div>
        {task.dueDate && (
          <span
            className="text-xs tabular-nums flex-shrink-0"
            style={{
              color: overdue ? C.error : C.textDisabled,
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            {fmtDate(task.dueDate)}
          </span>
        )}
      </div>
    </div>
  )
}

// ─── Kanban Column (All Agents view) ──────────────────────────────────────────

function KanbanColumn({
  column,
  tasks,
  onSelectTask,
  onDrop,
  onDragStart,
}: {
  column: typeof COLUMNS[number]
  tasks: Task[]
  onSelectTask: (id: string) => void
  onDrop: (status: TaskStatus) => void
  onDragStart: (id: string) => void
}) {
  const [dragOver, setDragOver] = useState(false)

  return (
    <div className="flex flex-col" style={{ minWidth: 260, flex: '1 1 260px' }}>
      {/* Column header */}
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: column.color }} />
        <span
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: column.color }}
        >
          {column.label}
        </span>
        <span
          className="ml-auto text-xs font-bold tabular-nums px-1.5 py-0.5 rounded"
          style={{ background: column.bg, color: column.color }}
        >
          {tasks.length}
        </span>
      </div>

      {/* Drop zone */}
      <div
        className="flex flex-col gap-3 rounded-xl p-3 flex-1 transition-all"
        style={{
          background: dragOver ? column.bg : C.elevated,
          border: `1px solid ${dragOver ? column.color + '55' : C.border}`,
          minHeight: 140,
        }}
        onDragOver={e => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={e => { e.preventDefault(); setDragOver(false); onDrop(column.key) }}
      >
        {tasks.length === 0 ? (
          <div
            className="flex-1 flex items-center justify-center text-xs"
            style={{ color: C.textDisabled }}
          >
            No tasks
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onSelect={() => onSelectTask(task.id)}
              onDragStart={onDragStart}
            />
          ))
        )}
      </div>
    </div>
  )
}

// ─── Agent Column (Per Agent view) ────────────────────────────────────────────

function AgentColumn({
  agent,
  tasks,
  onSelectTask,
  onDragStart,
}: {
  agent: { name: string; initials: string }
  tasks: Task[]
  onSelectTask: (id: string) => void
  onDragStart: (id: string) => void
}) {
  // Sort tasks: active first (scheduled, queue, in-progress), done last
  const sorted = [...tasks].sort((a, b) => {
    const order: Record<TaskStatus, number> = { scheduled: 0, queue: 1, 'in-progress': 2, done: 3 }
    return order[a.status] - order[b.status]
  })

  return (
    <div className="flex flex-col" style={{ minWidth: 260, flex: '0 0 260px' }}>
      {/* Agent header */}
      <div className="flex items-center gap-2.5 mb-3 px-1">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{
            background: 'rgba(139,92,246,0.15)',
            color: C.secondary,
            border: '1px solid rgba(139,92,246,0.25)',
          }}
        >
          {agent.initials}
        </div>
        <span className="text-sm font-semibold" style={{ color: C.textPrimary }}>
          {agent.name}
        </span>
        <span
          className="ml-auto text-xs font-bold tabular-nums px-1.5 py-0.5 rounded"
          style={{ background: C.surface, color: C.textDisabled, border: `1px solid ${C.border}` }}
        >
          {tasks.length}
        </span>
      </div>

      {/* Task list */}
      <div
        className="flex flex-col gap-3 rounded-xl p-3 flex-1"
        style={{
          background: C.elevated,
          border: `1px solid ${C.border}`,
          minHeight: 140,
        }}
      >
        {tasks.length === 0 ? (
          <div
            className="flex-1 flex items-center justify-center text-xs"
            style={{ color: C.textDisabled }}
          >
            No tasks
          </div>
        ) : (
          sorted.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onSelect={() => onSelectTask(task.id)}
              onDragStart={onDragStart}
              showStatus
            />
          ))
        )}
      </div>
    </div>
  )
}

// ─── Template Row ─────────────────────────────────────────────────────────────

function TemplateRow({
  template,
  onUse,
  onEdit,
  onDelete,
  isLast,
}: {
  template: TaskTemplate
  onUse: () => void
  onEdit: () => void
  onDelete: () => void
  isLast: boolean
}) {
  const p = PRIORITY[template.priority]
  return (
    <tr
      className="transition-colors hover:bg-white/[0.02]"
      style={{ borderBottom: isLast ? 'none' : `1px solid ${C.border}` }}
    >
      <td className="px-5 py-4">
        <p className="font-semibold text-sm" style={{ color: C.textPrimary }}>
          {template.title}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{
            color: C.textDisabled,
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {template.description}
        </p>
      </td>
      <td className="px-5 py-4">
        <span
          className="text-xs px-2 py-0.5 rounded font-medium"
          style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.textSecondary }}
        >
          {template.agentName}
        </span>
      </td>
      <td className="px-5 py-4">
        <span
          className="text-xs px-1.5 py-0.5 rounded font-semibold"
          style={{ background: p.bg, color: p.color }}
        >
          {p.label}
        </span>
      </td>
      <td
        className="px-5 py-4 text-xs tabular-nums"
        style={{ color: C.textDisabled, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {new Date(template.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={onUse}
            className="text-xs px-3 py-1.5 rounded font-semibold transition-opacity hover:opacity-80"
            style={{ background: C.primary, color: '#fff' }}
          >
            Use
          </button>
          <button
            onClick={onEdit}
            className="text-xs px-3 py-1.5 rounded font-semibold transition-opacity hover:opacity-80"
            style={{
              background: C.surface,
              border: `1px solid ${C.border}`,
              color: C.textSecondary,
            }}
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="text-xs px-3 py-1.5 rounded font-semibold transition-opacity hover:opacity-80"
            style={{
              background: 'rgba(239,68,68,0.1)',
              color: '#F87171',
              border: '1px solid rgba(239,68,68,0.2)',
            }}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function TaskBoard({
  tasks,
  templates,
  agents,
  onSelectTask,
  onStatusChange,
  onCreateTask,
  onUseTemplate,
  onEditTemplate,
  onDeleteTemplate,
}: TaskBoardProps) {
  const [activeTab, setActiveTab] = useState<BoardTab>('tasks')
  const [boardView, setBoardView] = useState<BoardView>('all')
  const draggedId = useRef<string | null>(null)

  function handleDragStart(id: string) {
    draggedId.current = id
  }

  function handleDrop(status: TaskStatus) {
    if (draggedId.current) {
      onStatusChange?.(draggedId.current, status)
      draggedId.current = null
    }
  }

  const agentsWithTasks = agents.filter(a => tasks.some(t => t.agentName === a.name))

  return (
    <div
      className="min-h-screen p-4 sm:p-6 lg:p-8"
      style={{ background: C.bg, color: C.textPrimary }}
    >
      <div className="space-y-6">

        {/* Page Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ letterSpacing: '-0.02em' }}>Tasks</h1>
            <p className="text-sm mt-1" style={{ color: C.textSecondary }}>
              One-off assignments across your agent fleet
            </p>
          </div>
          <button
            onClick={() => onCreateTask?.()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 active:opacity-70 flex-shrink-0"
            style={{ background: C.primary, color: '#fff' }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            New Task
          </button>
        </div>

        {/* Tabs */}
        <div style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="flex">
            {([['tasks', 'Tasks'], ['templates', 'Templates']] as [BoardTab, string][]).map(
              ([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className="px-4 py-2.5 text-sm font-semibold transition-colors"
                  style={{
                    color: activeTab === key ? C.textPrimary : C.textDisabled,
                    borderBottom:
                      activeTab === key ? `2px solid ${C.primary}` : '2px solid transparent',
                    marginBottom: -1,
                  }}
                >
                  {label}
                </button>
              )
            )}
          </div>
        </div>

        {/* ── Tasks Tab ─────────────────────────────────────────────── */}
        {activeTab === 'tasks' && (
          <>
            {/* View toggle + count */}
            <div className="flex items-center justify-between gap-4">
              <div
                className="inline-flex rounded-lg overflow-hidden"
                style={{ border: `1px solid ${C.border}`, background: C.surface }}
              >
                {([['all', 'All Agents'], ['per-agent', 'Per Agent']] as [BoardView, string][]).map(
                  ([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setBoardView(key)}
                      className="px-4 py-1.5 text-xs font-semibold transition-colors"
                      style={{
                        background: boardView === key ? C.primary : 'transparent',
                        color: boardView === key ? '#fff' : C.textDisabled,
                      }}
                    >
                      {label}
                    </button>
                  )
                )}
              </div>
              <p className="text-xs" style={{ color: C.textDisabled }}>
                {tasks.length} tasks
              </p>
            </div>

            {/* All Agents board — 4 status columns */}
            {boardView === 'all' && (
              <div
                className="flex gap-5 overflow-x-auto pb-4 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-[var(--sd-bg)] [&::-webkit-scrollbar-thumb]:bg-[var(--sd-border)] [&::-webkit-scrollbar-thumb]:rounded-full"
                style={{ scrollbarColor: 'var(--sd-border) var(--sd-bg)', scrollbarWidth: 'thin' }}
              >
                {COLUMNS.map(col => (
                  <KanbanColumn
                    key={col.key}
                    column={col}
                    tasks={tasks.filter(t => t.status === col.key)}
                    onSelectTask={id => onSelectTask?.(id)}
                    onDrop={handleDrop}
                    onDragStart={handleDragStart}
                  />
                ))}
              </div>
            )}

            {/* Per Agent board — 1 column per agent, all their tasks with status badges */}
            {boardView === 'per-agent' && (
              <div
                className="overflow-x-auto pb-4 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-[var(--sd-bg)] [&::-webkit-scrollbar-thumb]:bg-[var(--sd-border)] [&::-webkit-scrollbar-thumb]:rounded-full"
                style={{ scrollbarColor: 'var(--sd-border) var(--sd-bg)', scrollbarWidth: 'thin' }}
              >
                <div className="flex gap-5" style={{ minWidth: 'max-content' }}>
                  {agentsWithTasks.map(agent => (
                    <AgentColumn
                      key={agent.name}
                      agent={agent}
                      tasks={tasks.filter(t => t.agentName === agent.name)}
                      onSelectTask={id => onSelectTask?.(id)}
                      onDragStart={handleDragStart}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* ── Templates Tab ─────────────────────────────────────────── */}
        {activeTab === 'templates' && (
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: C.elevated, border: `1px solid ${C.border}` }}
          >
            {templates.length === 0 ? (
              <div className="px-5 py-12 text-center text-sm" style={{ color: C.textDisabled }}>
                No templates yet. Open a task and click{' '}
                <strong style={{ color: C.textSecondary }}>Save as Template</strong> to create one.
              </div>
            ) : (
              <div
                className="overflow-x-auto [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-[var(--sd-elevated)] [&::-webkit-scrollbar-thumb]:bg-[var(--sd-border)] [&::-webkit-scrollbar-thumb]:rounded-full"
                style={{ scrollbarColor: 'var(--sd-border) var(--sd-elevated)', scrollbarWidth: 'thin' }}
              >
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                      {['Template', 'Agent', 'Priority', 'Date Saved', ''].map(col => (
                        <th
                          key={col}
                          className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
                          style={{ color: C.textDisabled }}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {templates.map((tpl, i) => (
                      <TemplateRow
                        key={tpl.id}
                        template={tpl}
                        isLast={i === templates.length - 1}
                        onUse={() => onUseTemplate?.(tpl.id)}
                        onEdit={() => onEditTemplate?.(tpl.id)}
                        onDelete={() => onDeleteTemplate?.(tpl.id)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        <div className="h-4" />
      </div>
    </div>
  )
}
