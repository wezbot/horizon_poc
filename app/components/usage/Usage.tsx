'use client'

import { useState, useMemo } from 'react'
import type { UsageProps, AgentUsage, DateRange } from './types'

// Design tokens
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
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function fmtSpend(n: number) {
  return `$${n.toFixed(2)}`
}

function fmtTokens(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1000).toFixed(0)}K`
  return n.toString()
}

function fmtDay(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

// ─── Summary Card ────────────────────────────────────────────────────────────

function SummaryCard({ label, spend, tokens }: { label: string; spend: number; tokens: number }) {
  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-2"
      style={{ background: C.elevated, border: `1px solid ${C.border}` }}
    >
      <p
        className="text-xs font-semibold uppercase tracking-widest"
        style={{ color: C.textDisabled }}
      >
        {label}
      </p>
      <p
        className="text-3xl font-bold tabular-nums"
        style={{
          color: C.textPrimary,
          fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '-0.03em',
        }}
      >
        {fmtSpend(spend)}
      </p>
      <p
        className="text-sm tabular-nums"
        style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {fmtTokens(tokens)} tokens
      </p>
    </div>
  )
}

// ─── Agent Row ───────────────────────────────────────────────────────────────

function AgentRow({ agent, isLast }: { agent: AgentUsage; isLast: boolean }) {
  return (
    <tr
      className="transition-colors hover:bg-white/[0.025]"
      style={{ borderBottom: isLast ? 'none' : `1px solid ${C.border}` }}
    >
      {/* Agent */}
      <td className="px-5 py-3.5">
        <span
          className="font-semibold text-sm"
          style={{ color: C.textPrimary, fontFamily: 'JetBrains Mono, monospace' }}
        >
          {agent.agentName}
        </span>
      </td>

      {/* Model */}
      <td className="px-5 py-3.5">
        <span
          className="text-xs px-2 py-0.5 rounded"
          style={{
            color: C.textSecondary,
            background: C.surface,
            border: `1px solid ${C.border}`,
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          {agent.model}
        </span>
      </td>

      {/* Tokens */}
      <td
        className="px-5 py-3.5 tabular-nums text-sm"
        style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {fmtTokens(agent.tokensUsed)}
      </td>

      {/* Spend */}
      <td
        className="px-5 py-3.5 tabular-nums text-sm font-semibold"
        style={{ color: C.primary, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {fmtSpend(agent.spendUsd)}
      </td>

      {/* % of Total — fill bar */}
      <td className="px-5 py-3.5" style={{ minWidth: 160 }}>
        <div className="flex items-center gap-3">
          <div
            className="relative h-1.5 rounded-full overflow-hidden"
            style={{ width: 80, background: C.border }}
          >
            <div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ width: `${agent.percentOfTotal}%`, background: C.secondary }}
            />
          </div>
          <span
            className="tabular-nums text-xs"
            style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace', minWidth: 38 }}
          >
            {agent.percentOfTotal.toFixed(1)}%
          </span>
        </div>
      </td>

      {/* Avg/Run */}
      <td
        className="px-5 py-3.5 tabular-nums text-sm"
        style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace' }}
      >
        ${agent.avgCostPerRun.toFixed(3)}
      </td>
    </tr>
  )
}

// ─── Chart Toggle Button ─────────────────────────────────────────────────────

type ChartMode = 'spend' | 'tokens' | 'both'

function ChartToggle({
  mode,
  active,
  onClick,
}: {
  mode: ChartMode
  active: boolean
  onClick: () => void
}) {
  const labels: Record<ChartMode, string> = { spend: 'Spend', tokens: 'Tokens', both: 'Both' }
  return (
    <button
      onClick={onClick}
      className="px-3 py-1.5 text-xs font-semibold transition-all"
      style={{
        background: active ? C.primary : C.surface,
        color: active ? '#fff' : C.textSecondary,
        borderRight: mode !== 'both' ? `1px solid ${C.border}` : 'none',
      }}
    >
      {labels[mode]}
    </button>
  )
}

// ─── Filter Select ───────────────────────────────────────────────────────────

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
    <div className="flex flex-col gap-1">
      <label
        className="text-xs uppercase tracking-wider font-semibold"
        style={{ color: C.textDisabled }}
      >
        {label}
      </label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="px-3 py-1.5 rounded-lg text-sm outline-none"
        style={{
          background: C.surface,
          border: `1px solid ${C.border}`,
          color: C.textPrimary,
          minWidth: 140,
        }}
      >
        <option value="">{allLabel}</option>
        {options.map(o => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export function Usage({
  summary,
  dailyUsage,
  agentBreakdown,
  agents,
  models,
  onDateRangeChange,
  onAgentFilterChange,
  onModelFilterChange,
}: UsageProps) {
  const [chartMode, setChartMode] = useState<ChartMode>('spend')
  const [pendingFrom, setPendingFrom] = useState(dailyUsage[0]?.date ?? '')
  const [pendingTo, setPendingTo] = useState(dailyUsage[dailyUsage.length - 1]?.date ?? '')
  const [appliedRange, setAppliedRange] = useState<DateRange>({
    from: dailyUsage[0]?.date ?? '',
    to: dailyUsage[dailyUsage.length - 1]?.date ?? '',
  })
  const [selectedAgent, setSelectedAgent] = useState('')
  const [selectedModel, setSelectedModel] = useState('')
  const [hoveredDate, setHoveredDate] = useState<string | null>(null)

  const filteredDaily = useMemo(
    () => dailyUsage.filter(d => d.date >= appliedRange.from && d.date <= appliedRange.to),
    [dailyUsage, appliedRange]
  )

  const filteredAgents = useMemo(() => {
    let rows = agentBreakdown
    if (selectedAgent) rows = rows.filter(a => a.agentName === selectedAgent)
    if (selectedModel) rows = rows.filter(a => a.model === selectedModel)
    return rows
  }, [agentBreakdown, selectedAgent, selectedModel])

  const maxSpend = Math.max(...filteredDaily.map(d => d.spendUsd), 0.01)
  const maxTokens = Math.max(...filteredDaily.map(d => d.tokensUsed), 1)

  function applyRange() {
    const range = { from: pendingFrom, to: pendingTo }
    setAppliedRange(range)
    onDateRangeChange?.(range)
  }

  function handleAgentChange(v: string) {
    setSelectedAgent(v)
    onAgentFilterChange?.(v || null)
  }

  function handleModelChange(v: string) {
    setSelectedModel(v)
    onModelFilterChange?.(v || null)
  }

  // X-axis: show first, middle, last labels
  const labelIndices = new Set([0, Math.floor(filteredDaily.length / 2), filteredDaily.length - 1])

  const hoveredDay = hoveredDate ? filteredDaily.find(d => d.date === hoveredDate) ?? null : null

  return (
    <div
      className="min-h-screen p-4 sm:p-6 lg:p-8"
      style={{ background: C.bg, color: C.textPrimary }}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold" style={{ letterSpacing: '-0.02em' }}>
            Usage
          </h1>
          <p className="text-sm mt-1" style={{ color: C.textSecondary }}>
            Token consumption and spend across your agent fleet
          </p>
        </div>

        {/* ── Summary Cards ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SummaryCard
            label="Today"
            spend={summary.today.spendUsd}
            tokens={summary.today.tokensUsed}
          />
          <SummaryCard
            label="Last 7 Days"
            spend={summary.last7Days.spendUsd}
            tokens={summary.last7Days.tokensUsed}
          />
          <SummaryCard
            label="This Month"
            spend={summary.thisMonth.spendUsd}
            tokens={summary.thisMonth.tokensUsed}
          />
        </div>

        {/* ── Filters ───────────────────────────────────────────────── */}
        <div
          className="rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-end flex-wrap"
          style={{ background: C.elevated, border: `1px solid ${C.border}` }}
        >
          {/* Date range */}
          <div className="flex gap-3 items-end flex-wrap">
            <div className="flex flex-col gap-1">
              <label
                className="text-xs uppercase tracking-wider font-semibold"
                style={{ color: C.textDisabled }}
              >
                From
              </label>
              <input
                type="date"
                value={pendingFrom}
                onChange={e => setPendingFrom(e.target.value)}
                className="px-3 py-1.5 rounded-lg text-sm tabular-nums outline-none"
                style={{
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  color: C.textPrimary,
                  fontFamily: 'JetBrains Mono, monospace',
                  colorScheme: 'dark',
                }}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                className="text-xs uppercase tracking-wider font-semibold"
                style={{ color: C.textDisabled }}
              >
                To
              </label>
              <input
                type="date"
                value={pendingTo}
                onChange={e => setPendingTo(e.target.value)}
                className="px-3 py-1.5 rounded-lg text-sm tabular-nums outline-none"
                style={{
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  color: C.textPrimary,
                  fontFamily: 'JetBrains Mono, monospace',
                  colorScheme: 'dark',
                }}
              />
            </div>
            <button
              onClick={applyRange}
              className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 active:opacity-70"
              style={{ background: C.primary, color: '#fff' }}
            >
              Apply
            </button>
          </div>

          {/* Agent + Model filters */}
          <div className="flex gap-3 items-end flex-wrap sm:ml-auto">
            <FilterSelect
              label="Model"
              value={selectedModel}
              onChange={handleModelChange}
              options={models}
              allLabel="All Models"
            />
            <FilterSelect
              label="Agent"
              value={selectedAgent}
              onChange={handleAgentChange}
              options={agents}
              allLabel="All Agents"
            />
          </div>
        </div>

        {/* ── Chart ─────────────────────────────────────────────────── */}
        <div
          className="rounded-xl p-5"
          style={{ background: C.elevated, border: `1px solid ${C.border}` }}
        >
          {/* Chart header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: C.textDisabled }}
              >
                Daily Usage
              </p>
              <p className="text-xs mt-0.5" style={{ color: C.textDisabled }}>
                {fmtDay(appliedRange.from)} — {fmtDay(appliedRange.to)}
              </p>
            </div>
            <div
              className="flex rounded-lg overflow-hidden"
              style={{ border: `1px solid ${C.border}` }}
            >
              {(['spend', 'tokens', 'both'] as ChartMode[]).map(mode => (
                <ChartToggle
                  key={mode}
                  mode={mode}
                  active={chartMode === mode}
                  onClick={() => setChartMode(mode)}
                />
              ))}
            </div>
          </div>

          {/* Legend — shows hovered day values when hovering a bar */}
          <div className="flex items-center gap-5 mb-4" style={{ minHeight: 20 }}>
            {hoveredDay ? (
              <>
                <span
                  className="text-xs font-semibold"
                  style={{ color: C.textSecondary, fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {fmtDay(hoveredDay.date)}
                </span>
                {(chartMode === 'spend' || chartMode === 'both') && (
                  <span
                    className="text-xs font-bold tabular-nums"
                    style={{ color: C.primary, fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {fmtSpend(hoveredDay.spendUsd)}
                  </span>
                )}
                {(chartMode === 'tokens' || chartMode === 'both') && (
                  <span
                    className="text-xs font-bold tabular-nums"
                    style={{ color: C.secondary, fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {hoveredDay.tokensUsed.toLocaleString('en-US')} tokens
                  </span>
                )}
              </>
            ) : (
              <>
                {(chartMode === 'spend' || chartMode === 'both') && (
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: C.primary }} />
                    <span className="text-xs" style={{ color: C.textSecondary }}>Spend (USD)</span>
                  </div>
                )}
                {(chartMode === 'tokens' || chartMode === 'both') && (
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: C.secondary }} />
                    <span className="text-xs" style={{ color: C.textSecondary }}>Tokens</span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Bar chart */}
          <div className="flex items-end gap-px" style={{ height: 180 }}>
            {filteredDaily.map(day => {
              const spendPct = (day.spendUsd / maxSpend) * 100
              const tokenPct = (day.tokensUsed / maxTokens) * 100
              return (
                <div
                  key={day.date}
                  className="flex-1 flex items-end gap-px h-full cursor-crosshair"
                  style={{ minWidth: 10 }}
                  onMouseEnter={() => setHoveredDate(day.date)}
                  onMouseLeave={() => setHoveredDate(null)}
                >
                  {(chartMode === 'spend' || chartMode === 'both') && (
                    <div
                      className="flex-1 rounded-t-sm transition-all duration-150"
                      style={{
                        height: `${Math.max(spendPct, 1)}%`,
                        background: C.primary,
                        opacity: hoveredDate === day.date ? 1 : 0.75,
                      }}
                    />
                  )}
                  {(chartMode === 'tokens' || chartMode === 'both') && (
                    <div
                      className="flex-1 rounded-t-sm transition-all duration-150"
                      style={{
                        height: `${Math.max(tokenPct, 1)}%`,
                        background: C.secondary,
                        opacity: hoveredDate === day.date ? 1 : 0.75,
                      }}
                    />
                  )}
                </div>
              )
            })}
          </div>

          {/* X-axis labels */}
          <div className="flex mt-2">
            {filteredDaily.map((day, i) => (
              <div
                key={day.date}
                className="flex-1 text-center"
                style={{ minWidth: 10, visibility: labelIndices.has(i) ? 'visible' : 'hidden' }}
              >
                <span
                  className="text-xs whitespace-nowrap"
                  style={{ color: C.textDisabled, fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {fmtDay(day.date)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Agent Breakdown Table ──────────────────────────────────── */}
        <div
          className="rounded-xl overflow-hidden"
          style={{ background: C.elevated, border: `1px solid ${C.border}` }}
        >
          <div className="px-5 py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
            <p
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: C.textDisabled }}
            >
              Agent Breakdown
              {(selectedAgent || selectedModel) && (
                <span style={{ color: C.primary, marginLeft: 8, textTransform: 'none', letterSpacing: 0 }}>
                  — filtered
                </span>
              )}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                  {['Agent', 'Model', 'Tokens', 'Spend', '% of Total', 'Avg / Run'].map(col => (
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
                {filteredAgents.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-8 text-center text-sm"
                      style={{ color: C.textDisabled }}
                    >
                      No agents match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredAgents.map((agent, i) => (
                    <AgentRow
                      key={agent.agentName}
                      agent={agent}
                      isLast={i === filteredAgents.length - 1}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom padding */}
        <div className="h-4" />
      </div>
    </div>
  )
}
