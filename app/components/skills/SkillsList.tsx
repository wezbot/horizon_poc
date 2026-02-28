'use client'

import { useState, useEffect } from 'react'
import type { SkillsListProps, Skill, SkillScope } from './types'

// Design tokens — Space Grotesk / JetBrains Mono
const C = {
  bg:            'var(--sd-bg)',
  elevated:      'var(--sd-elevated)',
  surface:       'var(--sd-surface)',
  surfaceHover:  'var(--sd-surface-hover)',
  border:        'var(--sd-border)',
  borderLight:   'var(--sd-border-light)',
  primary:       '#FF6B2B',
  secondary:     '#8B5CF6',
  textPrimary:   'var(--sd-text-primary)',
  textSecondary: 'var(--sd-text-secondary)',
  textDisabled:  'var(--sd-text-disabled)',
  error:         '#EF4444',
}

type ViewMode = 'all' | 'per-agent'

// Strip markdown syntax for the preview snippet
function stripMarkdown(text: string): string {
  return text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`{1,3}([\s\S]*?)`{1,3}/g, '$1')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/\n+/g, ' ')
    .trim()
}

// ─── Scope Badge ──────────────────────────────────────────────────────────────

function ScopeBadge({ scope, agentName }: { scope: SkillScope; agentName: string | null }) {
  const isGlobal = scope === 'global'
  return (
    <span
      className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded font-semibold flex-shrink-0"
      style={{
        background: isGlobal ? 'rgba(255,107,43,0.1)' : 'rgba(139,92,246,0.1)',
        color: isGlobal ? C.primary : C.secondary,
        border: `1px solid ${isGlobal ? 'rgba(255,107,43,0.25)' : 'rgba(139,92,246,0.25)'}`,
      }}
    >
      {isGlobal ? (
        <>
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
            <circle cx="4.5" cy="4.5" r="3.5" stroke="currentColor" strokeWidth="1.2" />
            <path d="M4.5 1C4.5 1 3 2.5 3 4.5s1.5 3.5 1.5 3.5M4.5 1C4.5 1 6 2.5 6 4.5S4.5 8 4.5 8M1 4.5h7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Global
        </>
      ) : agentName}
    </span>
  )
}

// ─── Skill Card ───────────────────────────────────────────────────────────────

function SkillCard({
  skill,
  onClick,
}: {
  skill: Skill
  onClick: () => void
}) {
  const preview = stripMarkdown(skill.content)

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-xl p-4 group transition-all"
      style={{
        background: C.elevated,
        border: `1px solid ${C.border}`,
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.background = C.surfaceHover
        ;(e.currentTarget as HTMLElement).style.borderColor = C.borderLight
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background = C.elevated
        ;(e.currentTarget as HTMLElement).style.borderColor = C.border
      }}
    >
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <p className="text-sm font-semibold leading-snug" style={{ color: C.textPrimary }}>
          {skill.name}
        </p>
        <div className="flex items-center gap-2 flex-shrink-0">
          <ScopeBadge scope={skill.scope} agentName={skill.agentName} />
          <svg
            width="12" height="12" viewBox="0 0 12 12" fill="none"
            className="opacity-30 group-hover:opacity-60 transition-opacity flex-shrink-0"
            style={{ color: C.textSecondary }}
          >
            <path d="M2 10L10 2M10 2H5M10 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <p
        className="text-xs leading-relaxed"
        style={{
          color: C.textDisabled,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          fontFamily: 'inherit',
        }}
      >
        {preview}
      </p>
    </button>
  )
}

// ─── Skill Panel (slide-over) ─────────────────────────────────────────────────

function SkillPanel({
  skill,
  agents,
  isOpen,
  onClose,
  onSave,
  onDelete,
}: {
  skill: Skill | null   // null = creating new
  agents: { name: string; initials: string }[]
  isOpen: boolean
  onClose: () => void
  onSave: (data: Partial<Skill> & { id?: string }) => void
  onDelete: (id: string) => void
}) {
  const isNew = skill === null
  const [editing, setEditing] = useState(isNew)
  const [name, setName] = useState(skill?.name ?? '')
  const [scope, setScope] = useState<SkillScope>(skill?.scope ?? 'global')
  const [agentName, setAgentName] = useState(skill?.agentName ?? '')
  const [content, setContent] = useState(skill?.content ?? '')
  const [confirmDelete, setConfirmDelete] = useState(false)

  // Reset state whenever panel opens with a new skill
  useEffect(() => {
    setEditing(isNew)
    setName(skill?.name ?? '')
    setScope(skill?.scope ?? 'global')
    setAgentName(skill?.agentName ?? '')
    setContent(skill?.content ?? '')
    setConfirmDelete(false)
  }, [skill, isNew, isOpen])

  function handleSave() {
    onSave({
      ...(skill ? { id: skill.id } : {}),
      name: name.trim(),
      scope,
      agentName: scope === 'agent' ? agentName : null,
      content,
    })
    setEditing(false)
  }

  const inputStyle = {
    background: C.surface,
    border: `1px solid ${C.border}`,
    color: C.textPrimary,
    borderRadius: 8,
    padding: '10px 14px',
    width: '100%',
    fontSize: 14,
    outline: 'none',
    fontFamily: 'inherit',
  }

  const labelStyle = {
    fontSize: 11,
    fontWeight: 600 as const,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.06em',
    color: C.textDisabled,
    display: 'block' as const,
    marginBottom: 7,
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 transition-opacity"
        style={{
          background: 'rgba(0,0,0,0.5)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      />

      {/* Panel */}
      <div
        className="fixed right-0 top-0 bottom-0 z-50 flex flex-col"
        style={{
          width: 'min(520px, 100vw)',
          background: C.elevated,
          borderLeft: `1px solid ${C.border}`,
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.5)',
        }}
      >
        {/* Panel header */}
        <div
          className="flex items-center justify-between gap-4 px-6 py-4 flex-shrink-0"
          style={{ borderBottom: `1px solid ${C.border}` }}
        >
          <div className="flex items-center gap-3 min-w-0">
            {!editing && skill && (
              <ScopeBadge scope={skill.scope} agentName={skill.agentName} />
            )}
            <p className="text-base font-semibold truncate" style={{ color: C.textPrimary }}>
              {isNew ? 'New Skill' : editing ? 'Edit Skill' : skill?.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg transition-colors flex-shrink-0"
            style={{ color: C.textDisabled }}
            onMouseEnter={e => (e.currentTarget.style.color = C.textSecondary)}
            onMouseLeave={e => (e.currentTarget.style.color = C.textDisabled)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Panel body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {editing ? (
            <>
              {/* Name */}
              <div>
                <label style={labelStyle}>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Skill name"
                  style={inputStyle}
                  autoFocus
                />
              </div>

              {/* Scope */}
              <div>
                <label style={labelStyle}>Scope</label>
                <div className="flex gap-2">
                  {(['global', 'agent'] as SkillScope[]).map(s => (
                    <button
                      key={s}
                      onClick={() => setScope(s)}
                      className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all capitalize"
                      style={{
                        background: scope === s
                          ? s === 'global' ? 'rgba(255,107,43,0.12)' : 'rgba(139,92,246,0.12)'
                          : C.surface,
                        color: scope === s
                          ? s === 'global' ? C.primary : C.secondary
                          : C.textDisabled,
                        border: scope === s
                          ? `1px solid ${s === 'global' ? 'rgba(255,107,43,0.35)' : 'rgba(139,92,246,0.35)'}`
                          : `1px solid ${C.border}`,
                      }}
                    >
                      {s === 'global' ? 'Global' : 'Agent-specific'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Agent (when agent-scoped) */}
              {scope === 'agent' && (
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
                    <option value="" style={{ background: C.surface }}>Select agent…</option>
                    {agents.map(a => (
                      <option key={a.name} value={a.name} style={{ background: C.surface }}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Content */}
              <div>
                <label style={labelStyle}>Skill Definition (Markdown)</label>
                <textarea
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="## Skill Name&#10;&#10;Describe what this skill does and how to use it..."
                  rows={16}
                  style={{
                    ...inputStyle,
                    resize: 'vertical',
                    lineHeight: '1.6',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 13,
                  }}
                />
              </div>
            </>
          ) : (
            /* Read-only markdown view */
            <div>
              <pre
                className="text-sm leading-relaxed whitespace-pre-wrap break-words"
                style={{
                  color: C.textSecondary,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 13,
                  lineHeight: '1.7',
                }}
              >
                {skill?.content}
              </pre>
            </div>
          )}
        </div>

        {/* Panel footer */}
        <div
          className="flex items-center justify-between gap-3 px-6 py-4 flex-shrink-0 flex-wrap"
          style={{ borderTop: `1px solid ${C.border}` }}
        >
          {/* Left: Delete */}
          <div>
            {!isNew && !confirmDelete && (
              <button
                onClick={() => setConfirmDelete(true)}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
                style={{
                  background: 'rgba(239,68,68,0.1)',
                  color: '#F87171',
                  border: '1px solid rgba(239,68,68,0.2)',
                }}
              >
                Delete
              </button>
            )}
            {!isNew && confirmDelete && (
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: C.textSecondary }}>Sure?</span>
                <button
                  onClick={() => { onDelete(skill!.id); onClose() }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-80"
                  style={{ background: C.error, color: '#fff' }}
                >
                  Yes, delete
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-80"
                  style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.textSecondary }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2">
            {editing ? (
              <>
                {!isNew && (
                  <button
                    onClick={() => { setEditing(false); setConfirmDelete(false) }}
                    className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
                    style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.textSecondary }}
                  >
                    Cancel
                  </button>
                )}
                {isNew && (
                  <button
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
                    style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.textSecondary }}
                  >
                    Cancel
                  </button>
                )}
                <button
                  onClick={handleSave}
                  className="px-5 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 active:opacity-70"
                  style={{ background: C.primary, color: '#fff' }}
                >
                  {isNew ? 'Create Skill' : 'Save Changes'}
                </button>
              </>
            ) : (
              <button
                onClick={() => setEditing(true)}
                className="px-5 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
                style={{
                  background: C.surface,
                  border: `1px solid ${C.borderLight}`,
                  color: C.textSecondary,
                }}
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function SkillsList({
  skills,
  agents,
  onSave,
  onDelete,
}: SkillsListProps) {
  const [view, setView] = useState<ViewMode>('all')
  const [selectedSkill, setSelectedSkill] = useState<Skill | null | undefined>(undefined)
  // undefined = panel closed, null = new skill, Skill = view existing

  const panelOpen = selectedSkill !== undefined

  const globalSkills = skills.filter(s => s.scope === 'global')
  const agentsWithSkills = agents.filter(a => skills.some(s => s.agentName === a.name))

  function closePanel() { setSelectedSkill(undefined) }

  return (
    <div
      className="min-h-screen p-4 sm:p-6 lg:p-8"
      style={{ background: C.bg, color: C.textPrimary }}
    >
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ letterSpacing: '-0.02em' }}>Skills</h1>
          <p className="text-sm mt-1" style={{ color: C.textSecondary }}>
            Capabilities available across your agent fleet
          </p>
        </div>
        <button
          onClick={() => setSelectedSkill(null)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 active:opacity-70 flex-shrink-0"
          style={{ background: C.primary, color: '#fff' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          New Skill
        </button>
      </div>

      {/* View toggle + count */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div
          className="inline-flex rounded-lg overflow-hidden"
          style={{ border: `1px solid ${C.border}`, background: C.surface }}
        >
          {([['all', 'All Skills'], ['per-agent', 'Per Agent']] as [ViewMode, string][]).map(
            ([key, label]) => (
              <button
                key={key}
                onClick={() => setView(key)}
                className="px-4 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  background: view === key ? C.primary : 'transparent',
                  color: view === key ? '#fff' : C.textDisabled,
                }}
              >
                {label}
              </button>
            )
          )}
        </div>
        <p className="text-xs" style={{ color: C.textDisabled }}>
          {skills.length} skill{skills.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* ── All Skills view ──────────────────────────────────────── */}
      {view === 'all' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.length === 0 ? (
            <div
              className="col-span-full py-16 text-center text-sm rounded-xl"
              style={{ color: C.textDisabled, background: C.elevated, border: `1px solid ${C.border}` }}
            >
              No skills yet. Click <strong style={{ color: C.textSecondary }}>New Skill</strong> to add one.
            </div>
          ) : (
            skills.map(skill => (
              <SkillCard
                key={skill.id}
                skill={skill}
                onClick={() => setSelectedSkill(skill)}
              />
            ))
          )}
        </div>
      )}

      {/* ── Per Agent view ───────────────────────────────────────── */}
      {view === 'per-agent' && (
        <div className="space-y-8">
          {/* Global skills group */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  background: 'rgba(255,107,43,0.08)',
                  border: '1px solid rgba(255,107,43,0.2)',
                  color: C.primary,
                }}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M5 1C5 1 3.5 2.5 3.5 5s1.5 4 1.5 4M5 1C5 1 6.5 2.5 6.5 5S5 9 5 9M1 5h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                Global
              </div>
              <span className="text-xs" style={{ color: C.textDisabled }}>
                {globalSkills.length} skill{globalSkills.length !== 1 ? 's' : ''}
              </span>
            </div>
            {globalSkills.length === 0 ? (
              <p className="text-sm" style={{ color: C.textDisabled }}>No global skills.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {globalSkills.map(skill => (
                  <SkillCard key={skill.id} skill={skill} onClick={() => setSelectedSkill(skill)} />
                ))}
              </div>
            )}
          </div>

          {/* Per-agent groups */}
          {agentsWithSkills.map(agent => {
            const agentSkills = skills.filter(s => s.agentName === agent.name)
            return (
              <div key={agent.name}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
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
                  </div>
                  <span className="text-xs" style={{ color: C.textDisabled }}>
                    {agentSkills.length} skill{agentSkills.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {agentSkills.map(skill => (
                    <SkillCard key={skill.id} skill={skill} onClick={() => setSelectedSkill(skill)} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Slide-over panel */}
      <SkillPanel
        skill={selectedSkill ?? null}
        agents={agents}
        isOpen={panelOpen}
        onClose={closePanel}
        onSave={(data) => { onSave?.(data); closePanel() }}
        onDelete={(id) => { onDelete?.(id) }}
      />

      <div className="h-8" />
    </div>
  )
}
