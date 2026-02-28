'use client'

import type {
  DashboardProps,
  Task,
  TaskStatus,
  AgentStatusCounts,
  ScheduledJob,
  ActivityEntry,
  ActivityEventType,
} from './types'

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  bgBase:        'var(--sd-bg)',
  bgElevated:    'var(--sd-elevated)',
  bgSurface:     'var(--sd-surface)',
  textPrimary:   'var(--sd-text-primary)',
  textSecondary: 'var(--sd-text-secondary)',
  textDisabled:  'var(--sd-text-disabled)',
  border:        'var(--sd-border)',
  primary:       '#FF6B2B',
  secondary:     '#8B5CF6',
  success:       '#22C55E',
  warning:       '#EAB308',
  error:         '#EF4444',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

function formatRelativeTime(isoString: string): string {
  const now = new Date('2026-02-27T19:00:00Z') // fixed "now" for sample data
  const date = new Date(isoString)
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 1) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
}

function formatNextRun(isoString: string): string {
  const now = new Date('2026-02-27T19:00:00Z')
  const date = new Date(isoString)
  const diffMs = date.getTime() - now.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 0) return 'overdue'
  if (diffMins < 60) return `in ${diffMins}m`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `in ${diffHours}h`
  const diffDays = Math.floor(diffHours / 24)
  return `in ${diffDays}d`
}

// ─── Config maps ──────────────────────────────────────────────────────────────

const TASK_STATUS_CONFIG: Record<TaskStatus, { label: string; color: string; bg: string }> = {
  pending:     { label: 'Pending',     color: C.warning, bg: `${C.warning}20` },
  in_progress: { label: 'In Progress', color: C.primary, bg: `${C.primary}20` },
  done:        { label: 'Done',        color: C.success, bg: `${C.success}20` },
  blocked:     { label: 'Blocked',     color: C.error,   bg: `${C.error}20`   },
}

const AGENT_STATUS_CONFIG: Record<keyof AgentStatusCounts, { label: string; color: string }> = {
  running: { label: 'Running', color: C.success },
  idle:    { label: 'Idle',    color: C.warning },
  offline: { label: 'Offline', color: C.error   },
}

const ACTIVITY_EVENT_CONFIG: Record<ActivityEventType, { color: string; dot: string }> = {
  task_completed: { color: C.success,   dot: C.success   },
  task_started:   { color: C.primary,   dot: C.primary   },
  job_run:        { color: C.secondary, dot: C.secondary },
  job_failed:     { color: C.error,     dot: C.error     },
  agent_online:   { color: C.success,   dot: C.success   },
  agent_offline:  { color: C.textDisabled, dot: C.textDisabled },
  error:          { color: C.error,     dot: C.error     },
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SpendCard({ label, amount, currency }: { label: string; amount: number; currency: string }) {
  return (
    <div
      className="rounded-lg p-5 flex flex-col gap-3"
      style={{
        backgroundColor: C.bgElevated,
        border: `1px solid ${C.border}`,
        borderTop: `2px solid ${C.primary}`,
      }}
    >
      <p
        className="text-xs font-semibold tracking-[0.18em] uppercase"
        style={{ color: C.textSecondary }}
      >
        Spend / {label}
      </p>
      <p
        className="text-4xl font-medium tabular-nums leading-none"
        style={{ color: C.textPrimary, fontFamily: "'JetBrains Mono', monospace" }}
      >
        {formatCurrency(amount, currency)}
      </p>
    </div>
  )
}

function AgentStatusGroup({
  status,
  count,
  onClick,
}: {
  status: keyof AgentStatusCounts
  count: number
  onClick?: () => void
}) {
  const config = AGENT_STATUS_CONFIG[status]
  const isRunning = status === 'running'

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 group"
      title={`View ${config.label.toLowerCase()} agents`}
    >
      <span className="relative flex items-center justify-center w-2.5 h-2.5 shrink-0">
        {isRunning && (
          <span
            className="absolute inline-flex w-full h-full rounded-full animate-ping opacity-40"
            style={{ backgroundColor: config.color }}
          />
        )}
        <span
          className="relative w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: config.color }}
        />
      </span>
      <span
        className="text-2xl font-medium tabular-nums leading-none"
        style={{ color: C.textPrimary, fontFamily: "'JetBrains Mono', monospace" }}
      >
        {count}
      </span>
      <span
        className="text-xs font-medium tracking-[0.1em] uppercase"
        style={{ color: C.textDisabled }}
      >
        {config.label}
      </span>
    </button>
  )
}

function TaskRow({
  task,
  isLast,
  onClick,
}: {
  task: Task
  isLast: boolean
  onClick?: () => void
}) {
  const s = TASK_STATUS_CONFIG[task.status]

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
      style={{ borderBottom: isLast ? 'none' : `1px solid ${C.border}` }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = C.bgSurface }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
    >
      <span
        className="shrink-0 text-xs font-medium px-2 py-1 rounded text-center"
        style={{
          color: s.color,
          backgroundColor: s.bg,
          minWidth: '88px',
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        {s.label}
      </span>
      <span
        className="flex-1 text-sm min-w-0 truncate text-left"
        style={{ color: C.textPrimary }}
      >
        {task.title}
      </span>
      <span
        className="shrink-0 text-xs hidden sm:block"
        style={{ color: C.textDisabled, fontFamily: "'JetBrains Mono', monospace" }}
      >
        {task.assignedAgent ?? '—'}
      </span>
    </button>
  )
}

function JobRow({
  job,
  isLast,
  onClick,
}: {
  job: ScheduledJob
  isLast: boolean
  onClick?: () => void
}) {
  const isPaused = job.status === 'paused'
  const nextRunLabel = formatNextRun(job.nextRunAt)
  const isSoon = !isPaused && nextRunLabel.startsWith('in') && (nextRunLabel.includes('m') && !nextRunLabel.includes('h'))

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
      style={{ borderBottom: isLast ? 'none' : `1px solid ${C.border}` }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = C.bgSurface }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
    >
      {/* Status indicator */}
      <span className="relative flex items-center justify-center w-2 h-2 shrink-0">
        {!isPaused && (
          <span
            className="absolute inline-flex w-full h-full rounded-full"
            style={{
              backgroundColor: isSoon ? C.warning : C.success,
              opacity: isSoon ? 1 : 0.7,
            }}
          />
        )}
        {isPaused && (
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: C.textDisabled }} />
        )}
        {!isPaused && (
          <span className="relative w-2 h-2 rounded-full" style={{ backgroundColor: isSoon ? C.warning : C.success }} />
        )}
      </span>

      {/* Job name */}
      <span
        className="flex-1 text-sm min-w-0 truncate text-left"
        style={{ color: isPaused ? C.textDisabled : C.textPrimary }}
      >
        {job.name}
      </span>

      {/* Agent */}
      <span
        className="shrink-0 text-xs hidden sm:block"
        style={{ color: C.textDisabled, fontFamily: "'JetBrains Mono', monospace" }}
      >
        {job.agentName}
      </span>

      {/* Schedule label */}
      <span
        className="shrink-0 text-xs hidden md:block"
        style={{ color: C.textDisabled }}
      >
        {job.schedule}
      </span>

      {/* Next run */}
      <span
        className="shrink-0 text-xs font-medium tabular-nums"
        style={{
          color: isPaused ? C.textDisabled : isSoon ? C.warning : C.textSecondary,
          fontFamily: "'JetBrains Mono', monospace",
          minWidth: '48px',
          textAlign: 'right',
        }}
      >
        {isPaused ? 'paused' : nextRunLabel}
      </span>
    </button>
  )
}

function ActivityRow({
  entry,
  isLast,
}: {
  entry: ActivityEntry
  isLast: boolean
}) {
  const config = ACTIVITY_EVENT_CONFIG[entry.eventType]

  return (
    <div
      className="flex items-start gap-3 px-4 py-3"
      style={{ borderBottom: isLast ? 'none' : `1px solid ${C.border}` }}
    >
      {/* Colored dot */}
      <span
        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
        style={{ backgroundColor: config.dot }}
      />

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm leading-snug" style={{ color: C.textPrimary }}>
          <span
            className="font-medium mr-1.5"
            style={{ color: config.color, fontFamily: "'JetBrains Mono', monospace", fontSize: '11px' }}
          >
            {entry.agentName}
          </span>
          <span style={{ color: C.textSecondary }}>{entry.summary}</span>
        </p>
        {entry.tokensUsed !== undefined && entry.tokensUsed > 0 && (
          <p
            className="text-xs mt-0.5"
            style={{ color: C.textDisabled, fontFamily: "'JetBrains Mono', monospace" }}
          >
            {entry.tokensUsed.toLocaleString()} tokens
            {entry.costUsd !== undefined && entry.costUsd > 0
              ? ` · $${entry.costUsd.toFixed(3)}`
              : ''}
          </p>
        )}
      </div>

      {/* Timestamp */}
      <span
        className="shrink-0 text-xs tabular-nums"
        style={{ color: C.textDisabled, fontFamily: "'JetBrains Mono', monospace" }}
      >
        {formatRelativeTime(entry.timestamp)}
      </span>
    </div>
  )
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyState({ message }: { message: string }) {
  return (
    <p
      className="text-sm text-center py-8"
      style={{ color: C.textDisabled }}
    >
      {message}
    </p>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Dashboard({
  spendSummary,
  agentStatusCounts,
  tasks,
  scheduledJobs,
  recentActivity,
  onNavigateToAgents,
  onNavigateToTasks,
  onNavigateToJobs,
  onNavigateToActivity,
  onTaskClick,
  onJobClick,
  onAgentStatusClick,
}: DashboardProps) {
  return (
    <div
      className="min-h-full p-6 md:p-8"
      style={{
        backgroundColor: C.bgBase,
        fontFamily: "'Space Grotesk', sans-serif",
        backgroundImage: `radial-gradient(circle, ${C.textDisabled}22 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Page header */}
        <header className="mb-8">
          <p
            className="text-xs font-semibold tracking-[0.22em] uppercase mb-1"
            style={{ color: C.textDisabled }}
          >
            Horizon
          </p>
          <h1
            className="text-2xl font-semibold"
            style={{ color: C.textPrimary }}
          >
            Command Center
          </h1>
        </header>

        {/* Spend summary */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <SpendCard label="Today" amount={spendSummary.today} currency={spendSummary.currency} />
          <SpendCard label="Last 7 Days" amount={spendSummary.last7Days} currency={spendSummary.currency} />
          <SpendCard label="This Month" amount={spendSummary.thisMonth} currency={spendSummary.currency} />
        </section>

        {/* Fleet status */}
        <section
          className="rounded-lg mb-4 p-5"
          style={{ backgroundColor: C.bgElevated, border: `1px solid ${C.border}` }}
        >
          <div className="flex items-center justify-between mb-5">
            <span
              className="text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: C.textSecondary }}
            >
              Fleet Status
            </span>
            <button
              onClick={() => onNavigateToAgents?.()}
              className="text-xs transition-opacity hover:opacity-100"
              style={{ color: C.textSecondary, opacity: 0.6 }}
            >
              View agents →
            </button>
          </div>
          <div className="flex flex-wrap gap-8">
            {(Object.keys(agentStatusCounts) as (keyof AgentStatusCounts)[]).map((status) => (
              <AgentStatusGroup
                key={status}
                status={status}
                count={agentStatusCounts[status]}
                onClick={() => onAgentStatusClick?.(status)}
              />
            ))}
          </div>
        </section>

        {/* Scheduled jobs */}
        <section
          className="rounded-lg mb-4"
          style={{ backgroundColor: C.bgElevated, border: `1px solid ${C.border}` }}
        >
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ borderBottom: `1px solid ${C.border}` }}
          >
            <span
              className="text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: C.textSecondary }}
            >
              Scheduled Jobs
            </span>
            <button
              onClick={() => onNavigateToJobs?.()}
              className="text-xs transition-opacity hover:opacity-80"
              style={{ color: C.textSecondary, opacity: 0.6 }}
            >
              View all →
            </button>
          </div>

          {scheduledJobs.length === 0 ? (
            <EmptyState message="No scheduled jobs" />
          ) : (
            <>
              {/* Column labels */}
              <div
                className="hidden sm:flex items-center gap-3 px-4 py-2"
                style={{ borderBottom: `1px solid ${C.border}` }}
              >
                <span className="w-2 shrink-0" />
                <span
                  className="text-xs tracking-[0.12em] uppercase flex-1"
                  style={{ color: C.textDisabled }}
                >
                  Job
                </span>
                <span
                  className="text-xs tracking-[0.12em] uppercase shrink-0 hidden sm:block"
                  style={{ color: C.textDisabled }}
                >
                  Agent
                </span>
                <span
                  className="text-xs tracking-[0.12em] uppercase shrink-0 hidden md:block"
                  style={{ color: C.textDisabled }}
                >
                  Schedule
                </span>
                <span
                  className="text-xs tracking-[0.12em] uppercase shrink-0"
                  style={{ color: C.textDisabled, minWidth: '48px', textAlign: 'right' }}
                >
                  Next run
                </span>
              </div>

              <div>
                {scheduledJobs.map((job, i) => (
                  <JobRow
                    key={job.id}
                    job={job}
                    isLast={i === scheduledJobs.length - 1}
                    onClick={() => onJobClick?.(job.id)}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* Tasks */}
        <section
          className="rounded-lg mb-4"
          style={{ backgroundColor: C.bgElevated, border: `1px solid ${C.border}` }}
        >
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ borderBottom: `1px solid ${C.border}` }}
          >
            <span
              className="text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: C.textSecondary }}
            >
              Tasks
            </span>
            <button
              onClick={() => onNavigateToTasks?.()}
              className="text-xs font-medium transition-opacity hover:opacity-80"
              style={{ color: C.primary }}
            >
              View all →
            </button>
          </div>

          {tasks.length === 0 ? (
            <EmptyState message="No open tasks" />
          ) : (
            <>
              <div
                className="hidden sm:flex items-center gap-3 px-4 py-2"
                style={{ borderBottom: `1px solid ${C.border}` }}
              >
                <span
                  className="text-xs tracking-[0.12em] uppercase shrink-0"
                  style={{ color: C.textDisabled, minWidth: '88px' }}
                >
                  Status
                </span>
                <span
                  className="text-xs tracking-[0.12em] uppercase flex-1"
                  style={{ color: C.textDisabled }}
                >
                  Task
                </span>
                <span
                  className="text-xs tracking-[0.12em] uppercase shrink-0"
                  style={{ color: C.textDisabled }}
                >
                  Agent
                </span>
              </div>

              <div>
                {tasks.map((task, i) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    isLast={i === tasks.length - 1}
                    onClick={() => onTaskClick?.(task.id)}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* Recent activity */}
        <section
          className="rounded-lg"
          style={{ backgroundColor: C.bgElevated, border: `1px solid ${C.border}` }}
        >
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ borderBottom: `1px solid ${C.border}` }}
          >
            <span
              className="text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: C.textSecondary }}
            >
              Recent Activity
            </span>
            <button
              onClick={() => onNavigateToActivity?.()}
              className="text-xs transition-opacity hover:opacity-100"
              style={{ color: C.textSecondary, opacity: 0.6 }}
            >
              View all →
            </button>
          </div>

          {recentActivity.length === 0 ? (
            <EmptyState message="No recent activity" />
          ) : (
            <div>
              {recentActivity.map((entry, i) => (
                <ActivityRow
                  key={entry.id}
                  entry={entry}
                  isLast={i === recentActivity.length - 1}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
