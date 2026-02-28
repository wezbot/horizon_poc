import { useState } from 'react'
import type { JobDetailProps, Job, ScheduleType, FrequencyUnit } from '../types'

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

const TIMEZONES = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Australia/Sydney',
]

const FREQUENCY_UNITS: FrequencyUnit[] = ['minutes', 'hours', 'days', 'weeks']

// ─── Field Helpers ────────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label
      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
      style={{ color: C.textDisabled }}
    >
      {children}
    </label>
  )
}

function TextInput({
  value,
  onChange,
  placeholder,
  mono,
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  mono?: boolean
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-colors"
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        color: C.textPrimary,
        fontFamily: mono ? 'JetBrains Mono, monospace' : undefined,
      }}
    />
  )
}

function SelectInput({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  options: string[]
  placeholder?: string
}) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        color: value ? C.textPrimary : C.textDisabled,
      }}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map(o => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}

function Textarea({
  value,
  onChange,
  placeholder,
  rows = 5,
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
}) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none resize-none"
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        color: C.textPrimary,
      }}
    />
  )
}

// ─── Segmented Toggle ─────────────────────────────────────────────────────────

function SegmentedToggle<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string }[]
}) {
  return (
    <div
      className="inline-flex rounded-lg overflow-hidden"
      style={{ border: `1px solid ${C.border}`, background: C.surface }}
    >
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className="px-4 py-1.5 text-xs font-semibold transition-colors"
          style={{
            background: value === opt.value ? C.primary : 'transparent',
            color: value === opt.value ? '#fff' : C.textDisabled,
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

// ─── Section Card ─────────────────────────────────────────────────────────────

function SectionCard({
  title,
  children,
  action,
}: {
  title: string
  children: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: C.elevated, border: `1px solid ${C.border}` }}
    >
      <div
        className="px-5 py-3.5 flex items-center justify-between"
        style={{ borderBottom: `1px solid ${C.border}` }}
      >
        <p
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: C.textDisabled }}
        >
          {title}
        </p>
        {action}
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function JobDetail({ job, agents, skills, onSave, onCancel, onDelete }: JobDetailProps) {
  const isNew = job === null

  // Form state — initialised from existing job or blank for new
  const [title, setTitle] = useState(job?.title ?? '')
  const [agentName, setAgentName] = useState(job?.agentName ?? '')
  const [scheduleType, setScheduleType] = useState<ScheduleType>(
    job?.schedule.type ?? 'frequency'
  )
  const [cronExpr, setCronExpr] = useState(job?.schedule.cronExpression ?? '')
  const [freqValue, setFreqValue] = useState(
    String(job?.schedule.frequencyValue ?? 1)
  )
  const [freqUnit, setFreqUnit] = useState<FrequencyUnit>(
    job?.schedule.frequencyUnit ?? 'hours'
  )
  const [timezone, setTimezone] = useState(job?.schedule.timezone ?? 'UTC')
  const [actionType, setActionType] = useState<'prompt' | 'skill'>(
    job?.skillId ? 'skill' : 'prompt'
  )
  const [prompt, setPrompt] = useState(job?.prompt ?? '')
  const [skillId, setSkillId] = useState(job?.skillId ?? '')

  function handleSave() {
    const schedule =
      scheduleType === 'cron'
        ? { type: 'cron' as const, cronExpression: cronExpr, timezone, humanReadable: cronExpr }
        : {
            type: 'frequency' as const,
            frequencyValue: Number(freqValue),
            frequencyUnit: freqUnit,
            timezone,
            humanReadable: `Every ${freqValue} ${freqUnit}`,
          }

    const payload: Partial<Job> = {
      ...(job?.id ? { id: job.id } : {}),
      title,
      agentName,
      schedule,
      prompt: actionType === 'prompt' ? prompt : null,
      skillId: actionType === 'skill' ? skillId : null,
      skillName: actionType === 'skill' ? (skills.find(s => s.id === skillId)?.name ?? null) : null,
    }
    onSave?.(payload)
  }

  const skillOptions = skills.map(s => s.id)
  const skillLabels: Record<string, string> = Object.fromEntries(
    skills.map(s => [s.id, s.name])
  )

  return (
    <div
      className="min-h-screen p-4 sm:p-6 lg:p-8"
      style={{ background: C.bg, color: C.textPrimary }}
    >
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Page Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onCancel?.()}
            className="flex items-center gap-1.5 text-sm transition-opacity hover:opacity-70"
            style={{ color: C.textDisabled }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Jobs
          </button>
          <span style={{ color: C.border }}>/</span>
          <h1
            className="text-lg font-bold"
            style={{ color: C.textPrimary, letterSpacing: '-0.02em' }}
          >
            {isNew ? 'New Job' : title}
          </h1>
        </div>

        {/* ── Basic Info ────────────────────────────────────────────── */}
        <SectionCard title="Details">
          <div>
            <Label>Title</Label>
            <TextInput
              value={title}
              onChange={setTitle}
              placeholder="e.g. Daily Research Digest"
            />
          </div>
          <div>
            <Label>Agent</Label>
            <SelectInput
              value={agentName}
              onChange={setAgentName}
              options={agents}
              placeholder="Select an agent…"
            />
          </div>
        </SectionCard>

        {/* ── Schedule ─────────────────────────────────────────────── */}
        <SectionCard
          title="Schedule"
          action={
            <SegmentedToggle
              value={scheduleType}
              onChange={setScheduleType}
              options={[
                { value: 'frequency', label: 'Frequency' },
                { value: 'cron', label: 'Cron' },
              ]}
            />
          }
        >
          {scheduleType === 'frequency' ? (
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <Label>Every</Label>
                <input
                  type="number"
                  min={1}
                  value={freqValue}
                  onChange={e => setFreqValue(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none tabular-nums"
                  style={{
                    background: C.surface,
                    border: `1px solid ${C.border}`,
                    color: C.textPrimary,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                />
              </div>
              <div className="flex-1">
                <Label>Unit</Label>
                <SelectInput
                  value={freqUnit}
                  onChange={v => setFreqUnit(v as FrequencyUnit)}
                  options={FREQUENCY_UNITS}
                />
              </div>
            </div>
          ) : (
            <div>
              <Label>Cron Expression</Label>
              <TextInput
                value={cronExpr}
                onChange={setCronExpr}
                placeholder="0 8 * * 1-5"
                mono
              />
              <p className="text-xs mt-1.5" style={{ color: C.textDisabled }}>
                Standard cron format: minute hour day month weekday
              </p>
            </div>
          )}

          <div>
            <Label>Timezone</Label>
            <SelectInput
              value={timezone}
              onChange={setTimezone}
              options={TIMEZONES}
            />
          </div>
        </SectionCard>

        {/* ── Action ───────────────────────────────────────────────── */}
        <SectionCard
          title="Action"
          action={
            <SegmentedToggle
              value={actionType}
              onChange={setActionType}
              options={[
                { value: 'prompt', label: 'Prompt' },
                { value: 'skill', label: 'Skill' },
              ]}
            />
          }
        >
          {actionType === 'prompt' ? (
            <div>
              <Label>Prompt</Label>
              <Textarea
                value={prompt}
                onChange={setPrompt}
                placeholder="Describe what the agent should do when this job runs…"
                rows={6}
              />
            </div>
          ) : (
            <div>
              <Label>Skill</Label>
              <select
                value={skillId}
                onChange={e => setSkillId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  color: skillId ? C.textPrimary : C.textDisabled,
                }}
              >
                <option value="" disabled>
                  Select a skill…
                </option>
                {skills.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              {skillId && (
                <p className="text-xs mt-1.5" style={{ color: C.textDisabled }}>
                  The agent will execute the{' '}
                  <span style={{ color: C.secondary }}>{skillLabels[skillId]}</span> skill when
                  this job fires.
                </p>
              )}
            </div>
          )}
        </SectionCard>

        {/* ── Footer Actions ────────────────────────────────────────── */}
        <div
          className="flex items-center justify-between pt-2 pb-8"
        >
          {/* Delete — only for existing jobs */}
          {!isNew ? (
            <button
              onClick={() => job?.id && onDelete?.(job.id)}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
              style={{
                background: 'rgba(239,68,68,0.1)',
                color: '#F87171',
                border: '1px solid rgba(239,68,68,0.2)',
              }}
            >
              Delete Job
            </button>
          ) : (
            <div />
          )}

          <div className="flex gap-3">
            <button
              onClick={() => onCancel?.()}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
              style={{
                background: C.surface,
                color: C.textSecondary,
                border: `1px solid ${C.border}`,
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 active:opacity-70"
              style={{ background: C.primary, color: '#fff' }}
            >
              {isNew ? 'Create Job' : 'Save Changes'}
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
