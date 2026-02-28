'use client'

import { useState, useMemo } from 'react'
import type { JobsListProps, Job, JobRun, JobStatus, RunStatus } from './types'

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

type Tab = 'scheduled' | 'failed' | 'completed'

function fmtDateTime(iso: string): string {
  const d = new Date(iso)
  return (
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ', ' +
    d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  )
}

function fmtDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return s > 0 ? `${m}m ${s}s` : `${m}m`
}

const JOB_STATUS: Record<JobStatus, { label: string; bg: string; color: string }> = {
  scheduled: { label: 'Scheduled', bg: 'rgba(59,130,246,0.12)', color: '#60A5FA' },
  running:   { label: 'Running',   bg: 'rgba(245,158,11,0.12)', color: '#FCD34D' },
  failed:    { label: 'Failed',    bg: 'rgba(239,68,68,0.12)',  color: '#F87171' },
  disabled:  { label: 'Disabled',  bg: 'rgba(92,84,112,0.2)',   color: '#5C5470' },
}

const RUN_STATUS: Record<RunStatus, { label: string; bg: string; color: string }> = {
  success: { label: 'Success', bg: 'rgba(34,197,94,0.12)',  color: '#4ADE80' },
  failed:  { label: 'Failed',  bg: 'rgba(239,68,68,0.12)', color: '#F87171' },
  running: { label: 'Running', bg: 'rgba(245,158,11,0.12)', color: '#FCD34D' },
}

function StatusPill({ status }: { status: JobStatus }) {
  const cfg = JOB_STATUS[status]
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold"
      style={{ background: cfg.bg, color: cfg.color }}
    >
      {cfg.label}
    </span>
  )
}

function RunStatusPill({ status }: { status: RunStatus }) {
  const cfg = RUN_STATUS[status]
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold"
      style={{ background: cfg.bg, color: cfg.color }}
    >
      {cfg.label}
    </span>
  )
}

function Toggle({
  enabled,
  onChange,
}: {
  enabled: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      onClick={e => { e.stopPropagation(); onChange(!enabled) }}
      className="relative flex-shrink-0 transition-colors duration-200"
      style={{
        width: 36,
        height: 20,
        borderRadius: 10,
        background: enabled ? C.primary : C.border,
      }}
      aria-label={enabled ? 'Disable job' : 'Enable job'}
    >
      <span
        className="absolute top-0.5 transition-all duration-200"
        style={{
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: '#fff',
          left: enabled ? 18 : 2,
          opacity: enabled ? 1 : 0.5,
        }}
      />
    </button>
  )
}

function JobRow({
  job,
  onSelect,
  onToggle,
  isLast,
}: {
  job: Job
  onSelect: () => void
  onToggle: (enabled: boolean) => void
  isLast: boolean
}) {
  return (
    <tr
      className="cursor-pointer transition-colors hover:bg-white/[0.03]"
      style={{ borderBottom: isLast ? 'none' : `1px solid ${C.border}` }}
      onClick={onSelect}
    >
      {/* Job */}
      <td className="px-5 py-4">
        <p className="font-semibold text-sm" style={{ color: C.textPrimary }}>
          {job.title}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{ color: C.textDisabled, fontFamily: 'JetBrains Mono, monospace' }}
        >
          {job.schedule.humanReadable}
        </p>
      </td>

      {/* Agent */}
      <td className="px-5 py-4">
        <span
          className="text-xs px-2 py-0.5 rounded font-medium"
          style={{
            background: C.surface,
            border: `1px solid ${C.border}`,
            color: C.textSecondary,
          }}
        >
          {job.agentName}
        </span>
      </td>

      {/* Next Run */}
      <td
        className="px-5 py-4 text-xs tabular-nums"
        style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {job.nextRunAt ? (
          fmtDateTime(job.nextRunAt)
        ) : (
          <span style={{ color: C.textDisabled }}>—</span>
        )}
      </td>

      {/* Last Run */}
      <td
        className="px-5 py-4 text-xs tabular-nums"
        style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {job.lastRun ? (
          <div className="flex items-center gap-2">
            <span>{fmtDateTime(job.lastRun.startedAt)}</span>
            <RunStatusPill status={job.lastRun.status} />
          </div>
        ) : (
          <span style={{ color: C.textDisabled }}>Never</span>
        )}
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <StatusPill status={job.status} />
      </td>

      {/* Toggle */}
      <td className="px-5 py-4">
        <Toggle
          enabled={job.status !== 'disabled'}
          onChange={onToggle}
        />
      </td>
    </tr>
  )
}

function RunRow({ run, isLast }: { run: JobRun; isLast: boolean }) {
  return (
    <tr style={{ borderBottom: isLast ? 'none' : `1px solid ${C.border}` }}>
      {/* Job */}
      <td className="px-5 py-4">
        <p className="font-semibold text-sm" style={{ color: C.textPrimary }}>
          {run.jobTitle}
        </p>
      </td>

      {/* Agent */}
      <td className="px-5 py-4">
        <span
          className="text-xs px-2 py-0.5 rounded font-medium"
          style={{
            background: C.surface,
            border: `1px solid ${C.border}`,
            color: C.textSecondary,
          }}
        >
          {run.agentName}
        </span>
      </td>

      {/* Started At */}
      <td
        className="px-5 py-4 text-xs tabular-nums"
        style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {fmtDateTime(run.startedAt)}
      </td>

      {/* Duration */}
      <td
        className="px-5 py-4 text-xs tabular-nums"
        style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {run.durationSeconds !== null ? fmtDuration(run.durationSeconds) : '—'}
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <RunStatusPill status={run.status} />
      </td>
    </tr>
  )
}

// ─── Filter Helpers ───────────────────────────────────────────────────────────

type Period = 'all' | 'today' | '7d' | '30d'

const PERIODS: { value: Period; label: string }[] = [
  { value: 'all',  label: 'All' },
  { value: 'today', label: 'Today' },
  { value: '7d',   label: '7d' },
  { value: '30d',  label: '30d' },
]

function isPast(isoDate: string | null | undefined, period: Period): boolean {
  if (period === 'all') return true
  if (!isoDate) return false
  const d = new Date(isoDate).getTime()
  const now = Date.now()
  const startOfDay = new Date().setHours(0, 0, 0, 0)
  if (period === 'today') return d >= startOfDay
  if (period === '7d')   return d >= now - 7  * 86400_000
  if (period === '30d')  return d >= now - 30 * 86400_000
  return true
}

function isFuture(isoDate: string | null | undefined, period: Period): boolean {
  if (period === 'all') return true
  if (!isoDate) return false
  const d = new Date(isoDate).getTime()
  const now = Date.now()
  const endOfDay = new Date().setHours(23, 59, 59, 999)
  if (period === 'today') return d <= endOfDay
  if (period === '7d')   return d <= now + 7  * 86400_000
  if (period === '30d')  return d <= now + 30 * 86400_000
  return true
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: string[]
  allLabel: string
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
        style={{ color: C.textDisabled }}
      >
        {label}
      </span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="px-2.5 py-1.5 rounded-lg text-xs outline-none"
        style={{
          background: C.surface,
          border: `1px solid ${C.border}`,
          color: value ? C.textPrimary : C.textSecondary,
          minWidth: 120,
        }}
      >
        <option value="">{allLabel}</option>
        {options.map(o => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  )
}

function PeriodToggle({
  value,
  onChange,
}: {
  value: Period
  onChange: (v: Period) => void
}) {
  return (
    <div className="flex items-center gap-1">
      {PERIODS.map(p => (
        <button
          key={p.value}
          onClick={() => onChange(p.value)}
          className="px-3 py-1.5 rounded text-xs font-semibold transition-colors"
          style={{
            background: value === p.value ? C.primary : C.surface,
            color: value === p.value ? '#fff' : C.textDisabled,
            border: `1px solid ${value === p.value ? C.primary : C.border}`,
          }}
        >
          {p.label}
        </button>
      ))}
    </div>
  )
}

function FilterBar({
  agentFilter,
  setAgentFilter,
  statusFilter,
  setStatusFilter,
  period,
  setPeriod,
  agents,
  statusOptions,
}: {
  agentFilter: string
  setAgentFilter: (v: string) => void
  statusFilter: string
  setStatusFilter: (v: string) => void
  period: Period
  setPeriod: (v: Period) => void
  agents: string[]
  statusOptions: string[] | null
}) {
  return (
    <div
      className="flex items-center justify-between gap-4 flex-wrap px-5 py-3"
      style={{ borderBottom: `1px solid ${C.border}` }}
    >
      <div className="flex items-center gap-4 flex-wrap">
        <FilterSelect
          label="Agent"
          value={agentFilter}
          onChange={setAgentFilter}
          options={agents}
          allLabel="All Agents"
        />
        {statusOptions && (
          <FilterSelect
            label="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions}
            allLabel="All Statuses"
          />
        )}
      </div>
      <PeriodToggle value={period} onChange={setPeriod} />
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function JobsList({
  jobs,
  completedRuns,
  onSelectJob,
  onNewJob,
  onToggleJob,
}: JobsListProps) {
  const [activeTab, setActiveTab] = useState<Tab>('scheduled')

  // Filter state — shared across tabs, reset on tab switch would be noisy; keep persistent
  const [agentFilter, setAgentFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [period, setPeriod] = useState<Period>('all')

  // Derive unique agent list from all data
  const allAgents = Array.from(
    new Set([...jobs.map(j => j.agentName), ...completedRuns.map(r => r.agentName)])
  ).sort()

  // Base splits
  const scheduledBase = jobs.filter(j => j.status !== 'failed')
  const failedBase    = jobs.filter(j => j.status === 'failed')

  // Apply filters to scheduled jobs
  const scheduledJobs = scheduledBase.filter(j => {
    if (agentFilter && j.agentName !== agentFilter) return false
    if (statusFilter && j.status !== statusFilter) return false
    if (!isFuture(j.nextRunAt, period)) return false
    return true
  })

  // Apply filters to failed jobs
  const failedJobs = failedBase.filter(j => {
    if (agentFilter && j.agentName !== agentFilter) return false
    if (!isPast(j.lastRun?.startedAt, period)) return false
    return true
  })

  // Apply filters to completed runs
  const filteredRuns = completedRuns.filter(r => {
    if (agentFilter && r.agentName !== agentFilter) return false
    if (statusFilter && r.status !== statusFilter) return false
    if (!isPast(r.startedAt, period)) return false
    return true
  })

  function renderJobTable(rows: typeof jobs, emptyMessage: string) {
    if (rows.length === 0) {
      return (
        <div className="px-5 py-12 text-center text-sm" style={{ color: C.textDisabled }}>
          {emptyMessage}
        </div>
      )
    }
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
              {['Job', 'Agent', 'Next Run', 'Last Run', 'Status', ''].map(col => (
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
            {rows.map((job, i) => (
              <JobRow
                key={job.id}
                job={job}
                isLast={i === rows.length - 1}
                onSelect={() => onSelectJob?.(job.id)}
                onToggle={enabled => onToggleJob?.(job.id, enabled)}
              />
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'scheduled', label: `Scheduled (${scheduledJobs.length})` },
    { key: 'failed',    label: `Failed (${failedJobs.length})` },
    { key: 'completed', label: `Completed (${filteredRuns.length})` },
  ]

  // Status options vary by tab
  const statusOptions =
    activeTab === 'scheduled' ? ['scheduled', 'running', 'disabled'] :
    activeTab === 'completed' ? ['success', 'failed'] :
    null

  return (
    <div
      className="min-h-screen p-4 sm:p-6 lg:p-8"
      style={{ background: C.bg, color: C.textPrimary }}
    >
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Page Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ letterSpacing: '-0.02em' }}>
              Jobs
            </h1>
            <p className="text-sm mt-1" style={{ color: C.textSecondary }}>
              Scheduled tasks running across your agent fleet
            </p>
          </div>
          <button
            onClick={() => onNewJob?.()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 active:opacity-70 flex-shrink-0"
            style={{ background: C.primary, color: '#fff' }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            New Job
          </button>
        </div>

        {/* Tabs */}
        <div style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="flex">
            {tabs.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => { setActiveTab(key); setStatusFilter('') }}
                className="px-4 py-2.5 text-sm font-semibold transition-colors"
                style={{
                  color: activeTab === key ? C.textPrimary : C.textDisabled,
                  borderBottom:
                    activeTab === key
                      ? `2px solid ${key === 'failed' ? C.error : C.primary}`
                      : '2px solid transparent',
                  marginBottom: -1,
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Scheduled Tab ─────────────────────────────────────────── */}
        {activeTab === 'scheduled' && (
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: C.elevated, border: `1px solid ${C.border}` }}
          >
            <FilterBar
              agentFilter={agentFilter}
              setAgentFilter={setAgentFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              period={period}
              setPeriod={setPeriod}
              agents={allAgents}
              statusOptions={statusOptions}
            />
            {renderJobTable(scheduledJobs, 'No jobs match the current filters.')}
          </div>
        )}

        {/* ── Failed Tab ────────────────────────────────────────────── */}
        {activeTab === 'failed' && (
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: C.elevated, border: `1px solid ${C.border}` }}
          >
            <FilterBar
              agentFilter={agentFilter}
              setAgentFilter={setAgentFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              period={period}
              setPeriod={setPeriod}
              agents={allAgents}
              statusOptions={null}
            />
            {renderJobTable(failedJobs, 'No failed jobs match the current filters.')}
          </div>
        )}

        {/* ── Completed Tab ─────────────────────────────────────────── */}
        {activeTab === 'completed' && (
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: C.elevated, border: `1px solid ${C.border}` }}
          >
            <FilterBar
              agentFilter={agentFilter}
              setAgentFilter={setAgentFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              period={period}
              setPeriod={setPeriod}
              agents={allAgents}
              statusOptions={statusOptions}
            />
            {filteredRuns.length === 0 ? (
              <div className="px-5 py-12 text-center text-sm" style={{ color: C.textDisabled }}>
                No completed runs match the current filters.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                      {['Job', 'Agent', 'Started At', 'Duration', 'Status'].map(col => (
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
                    {filteredRuns.map((run, i) => (
                      <RunRow
                        key={run.id}
                        run={run}
                        isLast={i === filteredRuns.length - 1}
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
