/**
 * Horizon — UI Data Shapes Overview
 *
 * All entity interfaces aggregated from all 7 sections.
 * These define the shape of data that UI components expect.
 *
 * Note: Props interfaces (e.g. DashboardProps) are omitted here —
 * see each section's types.ts for the full component interface.
 */

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────

export interface SpendSummary {
  today: number
  thisMonth: number
  currency: string
}

export interface AgentStatusCounts {
  running: number
  idle: number
  offline: number
}

export type DashboardTaskStatus = 'pending' | 'in_progress' | 'done' | 'blocked'

export interface DashboardTask {
  id: string
  title: string
  status: DashboardTaskStatus
  assignedAgent: string | null
  createdAt: string
}

export type DashboardJobStatus = 'active' | 'paused'

export interface ScheduledJob {
  id: string
  name: string
  agentName: string
  schedule: string   // human-readable, e.g. "Daily at 9:00 AM"
  nextRunAt: string  // ISO date string
  status: DashboardJobStatus
}

export type DashboardActivityEventType =
  | 'task_completed'
  | 'task_started'
  | 'job_run'
  | 'job_failed'
  | 'agent_online'
  | 'agent_offline'
  | 'error'

export interface DashboardActivityEntry {
  id: string
  agentName: string
  eventType: DashboardActivityEventType
  summary: string
  timestamp: string
  tokensUsed?: number
  costUsd?: number
}

// ─────────────────────────────────────────────────────────────────────────────
// AGENTS
// ─────────────────────────────────────────────────────────────────────────────

export type AgentStatus = 'running' | 'idle' | 'offline'

export type AgentTaskStatus = 'pending' | 'in_progress' | 'done' | 'blocked'

export type AgentJobStatus = 'active' | 'paused'

export interface AgentStats {
  tokensToday: number
  spendTodayUsd: number
  tokensThisMonth: number
  spendThisMonthUsd: number
}

export interface AgentTask {
  id: string
  title: string
  status: AgentTaskStatus
}

export interface AgentJob {
  id: string
  name: string
  schedule: string   // human-readable, e.g. "Daily at 9:00 AM"
  nextRunAt: string  // ISO date string
  status: AgentJobStatus
}

export interface Agent {
  id: string
  name: string
  title: string
  model: string
  avatarUrl: string | null
  status: AgentStatus
  stats: AgentStats
  currentTask: AgentTask | null
  scheduledJobs: AgentJob[]
}

// ─────────────────────────────────────────────────────────────────────────────
// ACTIVITY
// ─────────────────────────────────────────────────────────────────────────────

export type EventType =
  | 'task_started'
  | 'task_completed'
  | 'job_run'
  | 'job_failed'
  | 'agent_online'
  | 'agent_offline'
  | 'error'

export interface ActivityEntry {
  id: string
  agentName: string
  eventType: EventType
  /** Brief one-liner shown in the feed row */
  summary: string
  /** Full description shown in the detail panel */
  detail: string
  timestamp: string
  tokensUsed: number
  costUsd: number
  /** Raw log lines shown in the detail panel (monospace, scrollable) */
  rawLog: string[]
}

// ─────────────────────────────────────────────────────────────────────────────
// USAGE
// ─────────────────────────────────────────────────────────────────────────────

export interface UsageSummary {
  tokensUsed: number
  spendUsd: number
}

export interface UsageSummaryWindow {
  today: UsageSummary
  last7Days: UsageSummary
  thisMonth: UsageSummary
}

export interface DailyUsage {
  date: string
  tokensUsed: number
  spendUsd: number
}

export interface AgentUsage {
  agentName: string
  model: string
  tokensUsed: number
  spendUsd: number
  percentOfTotal: number
  avgCostPerRun: number
  runCount: number
}

export interface DateRange {
  from: string
  to: string
}

// ─────────────────────────────────────────────────────────────────────────────
// JOBS
// ─────────────────────────────────────────────────────────────────────────────

export type JobStatus = 'scheduled' | 'running' | 'failed' | 'disabled'

export type RunStatus = 'success' | 'failed' | 'running'

export type ScheduleType = 'cron' | 'frequency'

export type FrequencyUnit = 'minutes' | 'hours' | 'days' | 'weeks'

export interface JobSchedule {
  type: ScheduleType
  /** Raw cron expression. Only present when type is "cron". */
  cronExpression?: string
  /** Numeric interval. Only present when type is "frequency". */
  frequencyValue?: number
  /** Time unit for the frequency interval. Only present when type is "frequency". */
  frequencyUnit?: FrequencyUnit
  timezone: string
  /** Human-readable description, e.g. "Weekdays at 8:00 AM ET" */
  humanReadable: string
}

export interface JobRun {
  id: string
  jobId: string
  jobTitle: string
  agentName: string
  startedAt: string
  completedAt: string | null
  durationSeconds: number | null
  status: RunStatus
}

export interface JobSkill {
  id: string
  name: string
}

export interface Job {
  id: string
  title: string
  agentName: string
  schedule: JobSchedule
  status: JobStatus
  /** Custom prompt the agent runs. Null when a skill is used instead. */
  prompt: string | null
  /** ID of the skill to execute. Null when a custom prompt is used instead. */
  skillId: string | null
  /** Display name of the skill. Null when a custom prompt is used instead. */
  skillName: string | null
  lastRun: JobRun | null
  /** ISO timestamp of the next scheduled execution. Null when the job is disabled. */
  nextRunAt: string | null
  createdAt: string
}

// ─────────────────────────────────────────────────────────────────────────────
// TASKS
// ─────────────────────────────────────────────────────────────────────────────

export type TaskStatus = 'scheduled' | 'queue' | 'in-progress' | 'done'

export type Priority = 'high' | 'medium' | 'low'

export interface TaskAgent {
  name: string
  initials: string
}

export interface Task {
  id: string
  title: string
  /** Full description / prompt for the agent */
  description: string
  agentName: string
  agentInitials: string
  status: TaskStatus
  priority: Priority
  /** ISO date string (YYYY-MM-DD), or null if no deadline set */
  dueDate: string | null
  createdAt: string
  updatedAt: string
}

export interface TaskTemplate {
  id: string
  title: string
  description: string
  agentName: string
  priority: Priority
  /** ID of the task this template was saved from, or null if created standalone */
  savedFromTaskId: string | null
  createdAt: string
}

// ─────────────────────────────────────────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────────────────────────────────────────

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

export interface SkillAgent {
  name: string
  initials: string
}
