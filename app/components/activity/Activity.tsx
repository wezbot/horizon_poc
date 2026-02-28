'use client'

import { useState, useMemo } from 'react'
import type { ActivityProps, ActivityEntry, EventType } from './types'

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  bgBase:        'var(--sd-bg)',
  bgElevated:    'var(--sd-elevated)',
  bgSurface:     'var(--sd-surface)',
  bgDeep:        'var(--sd-bg-deep)',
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

// ─── Agent color palette ──────────────────────────────────────────────────────
const AGENT_COLORS: Record<string, string> = {
  Monitor:    '#8B5CF6',
  Writer:     '#FF6B2B',
  Researcher: '#06B6D4',
  Coder:      '#84CC16',
  Analyst:    '#EAB308',
  Advisor:    '#A89FC0',
}

function agentColor(name: string): string {
  return AGENT_COLORS[name] ?? '#A89FC0'
}

// ─── Event type config ────────────────────────────────────────────────────────
const EVENT_CONFIG: Record<EventType, { label: string; color: string; bg: string }> = {
  task_started:   { label: 'Task Start',  color: C.primary,      bg: `${C.primary}22`      },
  task_completed: { label: 'Completed',   color: C.success,      bg: `${C.success}22`      },
  job_run:        { label: 'Job Run',     color: C.secondary,    bg: `${C.secondary}22`    },
  job_failed:     { label: 'Job Failed',  color: C.error,        bg: `${C.error}22`        },
  agent_online:   { label: 'Online',      color: C.success,      bg: `${C.success}18`      },
  agent_offline:  { label: 'Offline',     color: C.textDisabled, bg: `${C.textDisabled}18` },
  error:          { label: 'Error',       color: C.error,        bg: `${C.error}22`        },
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatRelative(iso: string): string {
  const now = new Date('2026-02-27T19:00:00Z')
  const diff = Math.floor((now.getTime() - new Date(iso).getTime()) / 60000)
  if (diff < 1)  return 'just now'
  if (diff < 60) return `${diff}m ago`
  const h = Math.floor(diff / 60)
  if (h < 24)    return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

function formatAbsolute(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false,
  })
}

function formatTokens(n: number): string {
  if (n === 0) return '—'
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return n.toString()
}

function logLineColor(line: string): string {
  if (line.startsWith('✓')) return C.success
  if (line.startsWith('✗')) return C.error
  if (line.startsWith('⚠')) return C.warning
  return C.textDisabled
}

// ─── Search icon ──────────────────────────────────────────────────────────────
function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ color: C.textDisabled }}>
      <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

// ─── Close icon ───────────────────────────────────────────────────────────────
function CloseIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
      <path d="M1 1L10 10M10 1L1 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

// ─── Feed row ─────────────────────────────────────────────────────────────────
function FeedRow({
  entry,
  isSelected,
  onClick,
}: {
  entry: ActivityEntry
  isSelected: boolean
  onClick: () => void
}) {
  const event = EVENT_CONFIG[entry.eventType]
  const color = agentColor(entry.agentName)

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2 md:gap-3 px-4 py-2.5 text-left transition-colors"
      style={{
        borderBottom: `1px solid ${C.border}`,
        backgroundColor: isSelected ? `${C.primary}0C` : 'transparent',
        borderLeft: `2px solid ${isSelected ? C.primary : 'transparent'}`,
      }}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.backgroundColor = C.bgSurface
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.backgroundColor = isSelected ? `${C.primary}0C` : 'transparent'
      }}
    >
      {/* Agent tag */}
      <span
        className="shrink-0 text-center rounded"
        style={{
          color,
          backgroundColor: `${color}18`,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          fontWeight: 600,
          padding: '2px 6px',
          minWidth: '70px',
          letterSpacing: '0.03em',
        }}
      >
        {entry.agentName}
      </span>

      {/* Event badge */}
      <span
        className="shrink-0 text-center rounded hidden sm:inline-block"
        style={{
          color: event.color,
          backgroundColor: event.bg,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          fontWeight: 500,
          padding: '2px 6px',
          minWidth: '76px',
        }}
      >
        {event.label}
      </span>

      {/* Summary */}
      <span className="flex-1 text-xs md:text-sm truncate" style={{ color: C.textSecondary }}>
        {entry.summary}
      </span>

      {/* Tokens */}
      <span
        className="shrink-0 text-xs tabular-nums hidden lg:block"
        style={{
          color: C.textDisabled,
          fontFamily: "'JetBrains Mono', monospace",
          minWidth: '48px',
          textAlign: 'right',
        }}
      >
        {formatTokens(entry.tokensUsed)}
      </span>

      {/* Cost */}
      <span
        className="shrink-0 text-xs tabular-nums hidden lg:block"
        style={{
          color: C.textDisabled,
          fontFamily: "'JetBrains Mono', monospace",
          minWidth: '44px',
          textAlign: 'right',
        }}
      >
        {entry.costUsd > 0 ? `$${entry.costUsd.toFixed(3)}` : '—'}
      </span>

      {/* Timestamp */}
      <span
        className="shrink-0 text-xs tabular-nums"
        style={{
          color: C.textDisabled,
          fontFamily: "'JetBrains Mono', monospace",
          minWidth: '52px',
          textAlign: 'right',
        }}
      >
        {formatRelative(entry.timestamp)}
      </span>
    </button>
  )
}

// ─── Detail panel ─────────────────────────────────────────────────────────────
function ActivityDetailPanel({
  entry,
  onClose,
}: {
  entry: ActivityEntry
  onClose?: () => void
}) {
  const event = EVENT_CONFIG[entry.eventType]
  const color = agentColor(entry.agentName)

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: C.bgElevated }}>
      {/* Header */}
      <div className="shrink-0 p-5" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Agent tag */}
            <span
              className="rounded text-xs font-semibold"
              style={{
                color,
                backgroundColor: `${color}18`,
                fontFamily: "'JetBrains Mono', monospace",
                padding: '3px 8px',
                letterSpacing: '0.03em',
              }}
            >
              {entry.agentName}
            </span>
            {/* Event badge */}
            <span
              className="rounded text-xs font-medium"
              style={{
                color: event.color,
                backgroundColor: event.bg,
                fontFamily: "'JetBrains Mono', monospace",
                padding: '3px 8px',
              }}
            >
              {event.label}
            </span>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="shrink-0 p-1.5 rounded transition-colors"
            style={{ color: C.textDisabled }}
            onMouseEnter={(e) => { e.currentTarget.style.color = C.textSecondary; e.currentTarget.style.backgroundColor = C.bgSurface }}
            onMouseLeave={(e) => { e.currentTarget.style.color = C.textDisabled; e.currentTarget.style.backgroundColor = 'transparent' }}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Absolute timestamp */}
        <p
          className="text-xs"
          style={{ color: C.textDisabled, fontFamily: "'JetBrains Mono', monospace" }}
        >
          {formatAbsolute(entry.timestamp)}
        </p>
      </div>

      {/* Stats */}
      <div className="shrink-0 grid grid-cols-2 gap-4 p-5" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div>
          <p className="text-xs mb-1" style={{ color: C.textDisabled }}>Tokens used</p>
          <p
            className="text-2xl font-medium tabular-nums"
            style={{ color: C.textPrimary, fontFamily: "'JetBrains Mono', monospace" }}
          >
            {formatTokens(entry.tokensUsed)}
          </p>
        </div>
        <div>
          <p className="text-xs mb-1" style={{ color: C.textDisabled }}>Cost</p>
          <p
            className="text-2xl font-medium tabular-nums"
            style={{ color: C.textPrimary, fontFamily: "'JetBrains Mono', monospace" }}
          >
            {entry.costUsd > 0 ? `$${entry.costUsd.toFixed(3)}` : '—'}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="shrink-0 p-5" style={{ borderBottom: `1px solid ${C.border}` }}>
        <p
          className="text-xs font-semibold tracking-[0.16em] uppercase mb-2"
          style={{ color: C.textDisabled }}
        >
          Description
        </p>
        <p className="text-sm leading-relaxed" style={{ color: C.textSecondary }}>
          {entry.detail}
        </p>
      </div>

      {/* Raw log */}
      <div className="flex flex-col flex-1 min-h-0 p-5">
        <p
          className="text-xs font-semibold tracking-[0.16em] uppercase mb-3 shrink-0"
          style={{ color: C.textDisabled }}
        >
          Log output
        </p>
        <div
          className="flex-1 overflow-y-auto rounded-lg p-4"
          style={{
            backgroundColor: C.bgDeep,
            border: `1px solid ${C.border}`,
            minHeight: '120px',
          }}
        >
          {entry.rawLog.map((line, i) => (
            <p
              key={i}
              className="text-xs leading-relaxed"
              style={{
                color: logLineColor(line),
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: i < entry.rawLog.length - 1 ? '2px' : 0,
              }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Styled select ────────────────────────────────────────────────────────────
function FilterSelect({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  placeholder: string
}) {
  const isActive = value !== ''
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        backgroundColor: isActive ? `${C.primary}15` : C.bgSurface,
        border: `1px solid ${isActive ? C.primary + '50' : C.border}`,
        color: isActive ? C.textPrimary : C.textSecondary,
        borderRadius: '6px',
        padding: '6px 10px',
        fontSize: '12px',
        fontFamily: "'JetBrains Mono', monospace",
        outline: 'none',
        cursor: 'pointer',
        minWidth: '110px',
      }}
    >
      <option value="" style={{ backgroundColor: C.bgElevated }}>{placeholder}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value} style={{ backgroundColor: C.bgElevated }}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export function Activity({
  entries,
  agents,
  eventTypes,
  onEntrySelect,
  onDetailClose,
}: ActivityProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [agentFilter, setAgentFilter] = useState('')
  const [eventFilter, setEventFilter] = useState('')

  const selectedEntry = entries.find((e) => e.id === selectedId) ?? null

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return entries.filter((e) => {
      if (agentFilter && e.agentName !== agentFilter) return false
      if (eventFilter && e.eventType !== eventFilter) return false
      if (q && !e.summary.toLowerCase().includes(q) && !e.agentName.toLowerCase().includes(q)) return false
      return true
    })
  }, [entries, search, agentFilter, eventFilter])

  const activeFilterCount = [agentFilter, eventFilter, search].filter(Boolean).length

  const handleSelect = (id: string) => {
    const next = selectedId === id ? null : id
    setSelectedId(next)
    if (next) onEntrySelect?.(next)
    else onDetailClose?.()
  }

  const handleClose = () => {
    setSelectedId(null)
    onDetailClose?.()
  }

  const clearFilters = () => {
    setSearch('')
    setAgentFilter('')
    setEventFilter('')
  }

  const eventTypeOptions = eventTypes.map((et) => ({
    value: et,
    label: EVENT_CONFIG[et].label,
  }))

  return (
    <div
      className="flex h-full"
      style={{ backgroundColor: C.bgBase, fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* ── Feed pane ── */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        {/* Page header */}
        <div
          className="shrink-0 px-6 pt-8 pb-4"
          style={{
            backgroundImage: `radial-gradient(circle, ${C.textDisabled}22 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        >
          <p
            className="text-xs font-semibold tracking-[0.22em] uppercase mb-1"
            style={{ color: C.textDisabled }}
          >
            Horizon
          </p>
          <h1 className="text-2xl font-semibold mb-5" style={{ color: C.textPrimary }}>
            Activity
          </h1>

          {/* Toolbar */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[160px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <SearchIcon />
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                style={{
                  width: '100%',
                  backgroundColor: C.bgSurface,
                  border: `1px solid ${search ? C.primary + '50' : C.border}`,
                  borderRadius: '6px',
                  padding: '6px 10px 6px 30px',
                  color: C.textPrimary,
                  fontSize: '12px',
                  fontFamily: "'JetBrains Mono', monospace",
                  outline: 'none',
                }}
              />
            </div>

            {/* Agent filter */}
            <FilterSelect
              value={agentFilter}
              onChange={setAgentFilter}
              options={agents.map((a) => ({ value: a, label: a }))}
              placeholder="All agents"
            />

            {/* Event type filter */}
            <FilterSelect
              value={eventFilter}
              onChange={setEventFilter}
              options={eventTypeOptions}
              placeholder="All events"
            />

            {/* Clear filters */}
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 rounded text-xs px-3 py-1.5 transition-colors"
                style={{
                  color: C.textSecondary,
                  border: `1px solid ${C.border}`,
                  backgroundColor: C.bgSurface,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.textSecondary }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border }}
              >
                <CloseIcon />
                Clear ({activeFilterCount})
              </button>
            )}
          </div>
        </div>

        {/* Column header */}
        <div
          className="shrink-0 flex items-center gap-2 md:gap-3 px-4 py-2"
          style={{
            backgroundColor: C.bgElevated,
            borderTop: `1px solid ${C.border}`,
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <span
            className="text-xs tracking-[0.12em] uppercase shrink-0"
            style={{ color: C.textDisabled, minWidth: '70px', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px' }}
          >
            Agent
          </span>
          <span
            className="text-xs tracking-[0.12em] uppercase shrink-0 hidden sm:block"
            style={{ color: C.textDisabled, minWidth: '76px', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px' }}
          >
            Event
          </span>
          <span
            className="text-xs tracking-[0.12em] uppercase flex-1"
            style={{ color: C.textDisabled, fontFamily: "'JetBrains Mono', monospace", fontSize: '10px' }}
          >
            Summary
          </span>
          <span
            className="text-xs tracking-[0.12em] uppercase shrink-0 hidden lg:block"
            style={{ color: C.textDisabled, minWidth: '48px', textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px' }}
          >
            Tokens
          </span>
          <span
            className="text-xs tracking-[0.12em] uppercase shrink-0 hidden lg:block"
            style={{ color: C.textDisabled, minWidth: '44px', textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px' }}
          >
            Cost
          </span>
          <span
            className="text-xs tracking-[0.12em] uppercase shrink-0"
            style={{ color: C.textDisabled, minWidth: '52px', textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px' }}
          >
            Time
          </span>
        </div>

        {/* Feed */}
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="flex items-center justify-center h-32">
              <p className="text-sm" style={{ color: C.textDisabled }}>No events match your filters</p>
            </div>
          ) : (
            filtered.map((entry) => (
              <FeedRow
                key={entry.id}
                entry={entry}
                isSelected={entry.id === selectedId}
                onClick={() => handleSelect(entry.id)}
              />
            ))
          )}
        </div>

        {/* Mobile detail (below feed) */}
        {selectedEntry && (
          <div
            className="lg:hidden shrink-0 overflow-y-auto"
            style={{ maxHeight: '50vh', borderTop: `1px solid ${C.border}` }}
          >
            <ActivityDetailPanel entry={selectedEntry} onClose={handleClose} />
          </div>
        )}
      </div>

      {/* ── Desktop detail panel ── */}
      {selectedEntry && (
        <div
          className="hidden lg:flex flex-col shrink-0 overflow-hidden"
          style={{ width: '380px', borderLeft: `1px solid ${C.border}` }}
        >
          <ActivityDetailPanel entry={selectedEntry} onClose={handleClose} />
        </div>
      )}
    </div>
  )
}
