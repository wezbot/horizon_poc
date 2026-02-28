import { useState } from 'react'
import type {
  AgentsProps,
  Agent,
  AgentStatus,
  AgentTaskStatus,
  AgentJob,
} from '../types'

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

// ─── Config maps ──────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<AgentStatus, { label: string; color: string; pulse: boolean }> = {
  running: { label: 'Running', color: C.success,      pulse: true  },
  idle:    { label: 'Idle',    color: C.warning,      pulse: false },
  offline: { label: 'Offline', color: C.textDisabled, pulse: false },
}

const TASK_STATUS_CONFIG: Record<AgentTaskStatus, { label: string; color: string; bg: string }> = {
  pending:     { label: 'Pending',     color: C.warning, bg: `${C.warning}20` },
  in_progress: { label: 'In Progress', color: C.primary, bg: `${C.primary}20` },
  done:        { label: 'Done',        color: C.success, bg: `${C.success}20` },
  blocked:     { label: 'Blocked',     color: C.error,   bg: `${C.error}20`   },
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n === 0 ? '—' : n.toString()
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
  return `in ${Math.floor(diffHours / 24)}d`
}

// ─── Status dot ───────────────────────────────────────────────────────────────
function StatusDot({ status, size = 8 }: { status: AgentStatus; size?: number }) {
  const cfg = STATUS_CONFIG[status]
  return (
    <span className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      {cfg.pulse && (
        <span
          className="absolute inline-flex w-full h-full rounded-full animate-ping opacity-40"
          style={{ backgroundColor: cfg.color }}
        />
      )}
      <span className="relative rounded-full" style={{ width: size, height: size, backgroundColor: cfg.color }} />
    </span>
  )
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({
  name,
  avatarUrl,
  size,
  highlighted,
}: {
  name: string
  avatarUrl: string | null
  size: number
  highlighted?: boolean
}) {
  return (
    <div
      className="shrink-0 rounded-xl flex items-center justify-center font-bold overflow-hidden"
      style={{
        width: size,
        height: size,
        backgroundColor: highlighted ? `${C.primary}20` : C.bgSurface,
        border: `1px solid ${highlighted ? C.primary + '50' : C.border}`,
        color: highlighted ? C.primary : C.textSecondary,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: size > 48 ? '18px' : '13px',
        letterSpacing: '0.04em',
      }}
    >
      {avatarUrl
        ? <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
        : getInitials(name)
      }
    </div>
  )
}

// ─── Agent card ───────────────────────────────────────────────────────────────
function AgentCard({
  agent,
  isSelected,
  onClick,
}: {
  agent: Agent
  isSelected: boolean
  onClick: () => void
}) {
  const status = STATUS_CONFIG[agent.status]
  const isOffline = agent.status === 'offline'

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-lg p-4 transition-all duration-150 group"
      style={{
        backgroundColor: isSelected ? `${C.primary}0D` : C.bgElevated,
        border: `1px solid ${isSelected ? C.primary + '50' : C.border}`,
        borderLeft: `2px solid ${isSelected ? C.primary : 'transparent'}`,
        opacity: isOffline && !isSelected ? 0.55 : 1,
      }}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.backgroundColor = C.bgSurface
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.backgroundColor = C.bgElevated
      }}
    >
      {/* Top row: avatar + name + status dot */}
      <div className="flex items-start gap-3">
        <Avatar name={agent.name} avatarUrl={agent.avatarUrl} size={44} highlighted={isSelected} />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p
              className="text-sm font-semibold leading-tight"
              style={{ color: isSelected ? C.textPrimary : C.textPrimary }}
            >
              {agent.name}
            </p>
            <StatusDot status={agent.status} size={8} />
          </div>
          <p className="text-xs mt-0.5 truncate" style={{ color: C.textSecondary }}>
            {agent.title}
          </p>
          <p
            className="text-xs mt-1.5 truncate"
            style={{ color: C.textDisabled, fontFamily: "'JetBrains Mono', monospace", fontSize: '11px' }}
          >
            {agent.model}
          </p>
        </div>
      </div>

      {/* Bottom: status + current task hint */}
      <div className="flex items-center gap-1.5 mt-3">
        <span className="text-xs font-medium" style={{ color: status.color }}>
          {status.label}
        </span>
        {agent.currentTask && (
          <>
            <span style={{ color: C.textDisabled, fontSize: '10px' }}>·</span>
            <span
              className="text-xs truncate"
              style={{ color: C.textDisabled }}
            >
              {agent.currentTask.title}
            </span>
          </>
        )}
        {!agent.currentTask && agent.status !== 'offline' && (
          <>
            <span style={{ color: C.textDisabled, fontSize: '10px' }}>·</span>
            <span className="text-xs" style={{ color: C.textDisabled }}>No active task</span>
          </>
        )}
      </div>
    </button>
  )
}

// ─── Job row (inside detail panel) ───────────────────────────────────────────
function DetailJobRow({ job, onClick }: { job: AgentJob; onClick?: () => void }) {
  const isPaused = job.status === 'paused'
  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-lg p-3 transition-colors"
      style={{ backgroundColor: C.bgSurface, border: `1px solid ${C.border}` }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1E1C2A' }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = C.bgSurface }}
    >
      <div className="flex items-center justify-between gap-2">
        <p
          className="text-sm font-medium truncate"
          style={{ color: isPaused ? C.textDisabled : C.textPrimary }}
        >
          {job.name}
        </p>
        <span
          className="shrink-0 text-xs tabular-nums"
          style={{
            color: isPaused ? C.textDisabled : C.textSecondary,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {isPaused ? 'paused' : formatNextRun(job.nextRunAt)}
        </span>
      </div>
      <p className="text-xs mt-0.5" style={{ color: C.textDisabled }}>{job.schedule}</p>
    </button>
  )
}

// ─── Detail panel ─────────────────────────────────────────────────────────────
function AgentDetailPanel({
  agent,
  onClose,
  onTaskClick,
  onJobClick,
}: {
  agent: Agent
  onClose?: () => void
  onTaskClick?: (taskId: string) => void
  onJobClick?: (jobId: string) => void
}) {
  const status = STATUS_CONFIG[agent.status]

  const statRows = [
    { label: 'Tokens today',   value: formatTokens(agent.stats.tokensToday) },
    { label: 'Spend today',    value: agent.stats.spendTodayUsd > 0 ? `$${agent.stats.spendTodayUsd.toFixed(2)}` : '—' },
    { label: 'Tokens / month', value: formatTokens(agent.stats.tokensThisMonth) },
    { label: 'Spend / month',  value: agent.stats.spendThisMonthUsd > 0 ? `$${agent.stats.spendThisMonthUsd.toFixed(2)}` : '—' },
  ]

  return (
    <div className="flex flex-col" style={{ backgroundColor: C.bgElevated }}>
      {/* Panel header */}
      <div
        className="flex items-start gap-4 p-5"
        style={{ borderBottom: `1px solid ${C.border}` }}
      >
        <Avatar name={agent.name} avatarUrl={agent.avatarUrl} size={56} highlighted />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="min-w-0">
              <h2 className="text-base font-semibold leading-tight" style={{ color: C.textPrimary }}>
                {agent.name}
              </h2>
              <p className="text-sm mt-0.5" style={{ color: C.textSecondary }}>{agent.title}</p>
              <p
                className="text-xs mt-1"
                style={{ color: C.textDisabled, fontFamily: "'JetBrains Mono', monospace", fontSize: '11px' }}
              >
                {agent.model}
              </p>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 p-1.5 rounded-md transition-colors ml-2"
              style={{ color: C.textDisabled }}
              onMouseEnter={(e) => { e.currentTarget.style.color = C.textSecondary; e.currentTarget.style.backgroundColor = C.bgSurface }}
              onMouseLeave={(e) => { e.currentTarget.style.color = C.textDisabled; e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Status */}
          <div className="flex items-center gap-1.5 mt-2">
            <StatusDot status={agent.status} size={6} />
            <span className="text-xs font-medium" style={{ color: status.color }}>
              {status.label}
            </span>
          </div>
        </div>
      </div>

      {/* Usage stats */}
      <div className="p-5" style={{ borderBottom: `1px solid ${C.border}` }}>
        <p
          className="text-xs font-semibold tracking-[0.18em] uppercase mb-4"
          style={{ color: C.textDisabled }}
        >
          Usage
        </p>
        <div className="grid grid-cols-2 gap-4">
          {statRows.map(({ label, value }) => (
            <div key={label}>
              <p className="text-xs" style={{ color: C.textDisabled }}>{label}</p>
              <p
                className="text-xl font-medium tabular-nums mt-0.5"
                style={{ color: C.textPrimary, fontFamily: "'JetBrains Mono', monospace" }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Current task */}
      <div className="p-5" style={{ borderBottom: `1px solid ${C.border}` }}>
        <p
          className="text-xs font-semibold tracking-[0.18em] uppercase mb-3"
          style={{ color: C.textDisabled }}
        >
          Current Task
        </p>
        {agent.currentTask ? (
          <button
            onClick={() => onTaskClick?.(agent.currentTask!.id)}
            className="w-full text-left rounded-lg p-3 transition-colors"
            style={{ backgroundColor: C.bgSurface, border: `1px solid ${C.border}` }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1E1C2A' }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = C.bgSurface }}
          >
            <div className="flex items-start gap-2">
              <span
                className="shrink-0 text-xs font-medium px-1.5 py-0.5 rounded mt-0.5"
                style={{
                  color: TASK_STATUS_CONFIG[agent.currentTask.status].color,
                  backgroundColor: TASK_STATUS_CONFIG[agent.currentTask.status].bg,
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {TASK_STATUS_CONFIG[agent.currentTask.status].label}
              </span>
              <p className="text-sm leading-snug" style={{ color: C.textPrimary }}>
                {agent.currentTask.title}
              </p>
            </div>
          </button>
        ) : (
          <p className="text-sm" style={{ color: C.textDisabled }}>No active task</p>
        )}
      </div>

      {/* Scheduled jobs */}
      <div className="p-5">
        <p
          className="text-xs font-semibold tracking-[0.18em] uppercase mb-3"
          style={{ color: C.textDisabled }}
        >
          Scheduled Jobs
        </p>
        {agent.scheduledJobs.length > 0 ? (
          <div className="flex flex-col gap-2">
            {agent.scheduledJobs.map((job) => (
              <DetailJobRow
                key={job.id}
                job={job}
                onClick={() => onJobClick?.(job.id)}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm" style={{ color: C.textDisabled }}>No scheduled jobs</p>
        )}
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export function Agents({
  agents,
  onAgentSelect,
  onDetailClose,
  onTaskClick,
  onJobClick,
}: AgentsProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selectedAgent = agents.find((a) => a.id === selectedId) ?? null

  const handleSelect = (agentId: string) => {
    const next = selectedId === agentId ? null : agentId
    setSelectedId(next)
    if (next) onAgentSelect?.(next)
    else onDetailClose?.()
  }

  const handleClose = () => {
    setSelectedId(null)
    onDetailClose?.()
  }

  const running = agents.filter((a) => a.status === 'running').length
  const idle = agents.filter((a) => a.status === 'idle').length
  const offline = agents.filter((a) => a.status === 'offline').length

  return (
    <div
      className="flex h-full"
      style={{ backgroundColor: C.bgBase, fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* ── Grid pane ── */}
      <div
        className="flex-1 min-w-0 overflow-y-auto p-6 md:p-8"
        style={{
          backgroundImage: `radial-gradient(circle, ${C.textDisabled}22 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      >
        {/* Header */}
        <header className="mb-8">
          <p
            className="text-xs font-semibold tracking-[0.22em] uppercase mb-1"
            style={{ color: C.textDisabled }}
          >
            Horizon
          </p>
          <h1 className="text-2xl font-semibold" style={{ color: C.textPrimary }}>
            Agent Fleet
          </h1>
          <p className="text-sm mt-1.5" style={{ color: C.textSecondary }}>
            <span style={{ color: C.success }}>{running} running</span>
            <span style={{ color: C.textDisabled }}> · </span>
            <span style={{ color: C.warning }}>{idle} idle</span>
            <span style={{ color: C.textDisabled }}> · </span>
            <span>{offline} offline</span>
          </p>
        </header>

        {/* Agent grid */}
        <div
          className={[
            'grid gap-3',
            selectedAgent
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
          ].join(' ')}
        >
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              isSelected={agent.id === selectedId}
              onClick={() => handleSelect(agent.id)}
            />
          ))}
        </div>

        {/* Mobile detail panel (below grid) */}
        {selectedAgent && (
          <div
            className="lg:hidden mt-4 rounded-lg overflow-hidden"
            style={{ border: `1px solid ${C.border}` }}
          >
            <AgentDetailPanel
              agent={selectedAgent}
              onClose={handleClose}
              onTaskClick={onTaskClick}
              onJobClick={onJobClick}
            />
          </div>
        )}
      </div>

      {/* ── Desktop detail panel (right side) ── */}
      {selectedAgent && (
        <div
          className="hidden lg:flex flex-col shrink-0 overflow-y-auto"
          style={{
            width: '360px',
            borderLeft: `1px solid ${C.border}`,
          }}
        >
          <AgentDetailPanel
            agent={selectedAgent}
            onClose={handleClose}
            onTaskClick={onTaskClick}
            onJobClick={onJobClick}
          />
        </div>
      )}
    </div>
  )
}
