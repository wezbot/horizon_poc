export type SkillScope = 'global' | 'agent'

export interface Skill {
  id: string
  name: string
  scope: SkillScope
  /** Agent name for agent-scoped skills; null for global skills */
  agentName: string | null
  /** Full skill definition written in markdown */
  content: string
  createdAt: string
  updatedAt: string
}

export interface Agent {
  name: string
  initials: string
}

// ─── Main List Props ───────────────────────────────────────────────────────────

export interface SkillsListProps {
  skills: Skill[]
  agents: Agent[]
  /** Called when the user saves a new or edited skill */
  onSave?: (skill: Partial<Skill> & { id?: string }) => void
  /** Called when the user deletes a skill */
  onDelete?: (skillId: string) => void
}
