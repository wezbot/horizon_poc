'use client'

import { useState } from 'react'
import type { TaskDetailProps, Task, Priority, TaskStatus } from './types'

// Design tokens — primary #FF6B2B, secondary #8B5CF6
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

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string; bg: string }[] = [
  { value: 'high',   label: 'High',   color: '#F87171', bg: 'rgba(239,68,68,0.12)'  },
  { value: 'medium', label: 'Medium', color: '#FCD34D', bg: 'rgba(245,158,11,0.12)' },
  { value: 'low',    label: 'Low',    color: '#A89FC0', bg: 'rgba(168,159,192,0.1)' },
]

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'scheduled',   label: 'Scheduled'   },
  { value: 'queue',       label: 'Queue'        },
  { value: 'in-progress', label: 'In Progress'  },
  { value: 'done',        label: 'Done'         },
]

const inputStyle = {
  background: C.surface,
  border: `1px solid ${C.border}`,
  color: C.textPrimary,
  borderRadius: 8,
  padding: '12px 16px',
  width: '100%',
  fontSize: 14,
  outline: 'none',
  fontFamily: 'inherit',
}

const labelStyle = {
  fontSize: 12,
  fontWeight: 600,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.06em',
  color: C.textDisabled,
  display: 'block',
  marginBottom: 8,
}

export function TaskDetail({
  task,
  agents,
  onSave,
  onSaveAsTemplate,
  onDelete,
  onCancel,
}: TaskDetailProps) {
  const isNew = task === null

  const [title, setTitle]             = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [agentName, setAgentName]     = useState(task?.agentName ?? (agents[0]?.name ?? ''))
  const [priority, setPriority]       = useState<Priority>(task?.priority ?? 'medium')
  const [status, setStatus]           = useState<TaskStatus>(task?.status ?? 'scheduled')
  const [dueDate, setDueDate]         = useState(task?.dueDate ?? '')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  function handleSave() {
    onSave?.({
      ...(task ? { id: task.id } : {}),
      title: title.trim(),
      description,
      agentName,
      agentInitials: agents.find(a => a.name === agentName)?.initials ?? '',
      priority,
      status,
      dueDate: dueDate || null,
    })
  }

  return (
    <div
      className="min-h-screen p-4 sm:p-6 lg:p-8"
      style={{ background: C.bg, color: C.textPrimary }}
    >
      <div className="max-w-2xl mx-auto space-y-8">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <button
            onClick={() => onCancel?.()}
            className="transition-colors hover:opacity-80"
            style={{ color: C.textSecondary }}
          >
            Tasks
          </button>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ color: C.textDisabled }}>
            <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ color: C.textPrimary }}>
            {isNew ? 'New Task' : task.title}
          </span>
        </div>

        {/* Title */}
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ letterSpacing: '-0.02em', color: C.textPrimary }}
          >
            {isNew ? 'New Task' : 'Edit Task'}
          </h1>
        </div>

        {/* Card */}
        <div
          className="rounded-xl p-6 sm:p-8 space-y-6"
          style={{ background: C.elevated, border: `1px solid ${C.border}` }}
        >
          {/* Title */}
          <div>
            <label style={labelStyle}>Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Task title"
              style={inputStyle}
            />
          </div>

          {/* Description / Prompt */}
          <div>
            <label style={labelStyle}>Description / Prompt</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe what the agent should do..."
              rows={5}
              style={{
                ...inputStyle,
                resize: 'vertical',
                lineHeight: '1.6',
              }}
            />
          </div>

          {/* Agent + Status row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Agent */}
            <div>
              <label style={labelStyle}>Agent</label>
              <select
                value={agentName}
                onChange={e => setAgentName(e.target.value)}
                style={{
                  ...inputStyle,
                  cursor: 'pointer',
                  appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%235C5470' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 14px center',
                  paddingRight: 36,
                }}
              >
                {agents.map(a => (
                  <option key={a.name} value={a.name} style={{ background: C.surface }}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div>
              <label style={labelStyle}>Status</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as TaskStatus)}
                style={{
                  ...inputStyle,
                  cursor: 'pointer',
                  appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%235C5470' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 14px center',
                  paddingRight: 36,
                }}
              >
                {STATUS_OPTIONS.map(s => (
                  <option key={s.value} value={s.value} style={{ background: C.surface }}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Priority + Due Date row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Priority */}
            <div>
              <label style={labelStyle}>Priority</label>
              <div className="flex gap-2">
                {PRIORITY_OPTIONS.map(p => (
                  <button
                    key={p.value}
                    onClick={() => setPriority(p.value)}
                    className="flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all"
                    style={{
                      background: priority === p.value ? p.bg : C.surface,
                      color: priority === p.value ? p.color : C.textDisabled,
                      border: priority === p.value
                        ? `1px solid ${p.color}55`
                        : `1px solid ${C.border}`,
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label style={labelStyle}>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                style={{
                  ...inputStyle,
                  colorScheme: 'dark',
                }}
              />
            </div>
          </div>
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-between gap-3 flex-wrap pt-4">
          {/* Left: Delete */}
          <div>
            {!isNew && !showDeleteConfirm && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
                style={{
                  background: 'rgba(239,68,68,0.1)',
                  color: '#F87171',
                  border: '1px solid rgba(239,68,68,0.2)',
                }}
              >
                Delete Task
              </button>
            )}
            {!isNew && showDeleteConfirm && (
              <div className="flex items-center gap-2">
                <span className="text-sm" style={{ color: C.textSecondary }}>Are you sure?</span>
                <button
                  onClick={() => onDelete?.(task!.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-80"
                  style={{ background: C.error, color: '#fff' }}
                >
                  Yes, delete
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-80"
                  style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.textSecondary }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Right: Save as Template + Cancel + Save */}
          <div className="flex items-center gap-2">
            {!isNew && (
              <button
                onClick={() => onSaveAsTemplate?.(task!.id)}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
                style={{
                  background: 'rgba(139,92,246,0.12)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  color: C.secondary,
                }}
              >
                Save as Template
              </button>
            )}
            <button
              onClick={() => onCancel?.()}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                color: C.textSecondary,
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 active:opacity-70"
              style={{ background: C.primary, color: '#fff' }}
            >
              {isNew ? 'Create Task' : 'Save Changes'}
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
