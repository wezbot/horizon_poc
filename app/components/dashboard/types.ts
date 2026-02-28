export interface SpendSummary {
  today: number
  last7Days: number
  thisMonth: number
  currency: string
}

export interface AgentStatusCounts {
  running: number
  idle: number
  offline: number
}

export type TaskStatus = 'pending' | 'in_progress' | 'done' | 'blocked'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  assignedAgent: string | null
  createdAt: string
}

export type JobStatus = 'active' | 'paused'

export interface ScheduledJob {
  id: string
  name: string
  agentName: string
  schedule: string   // human-readable, e.g. "Daily at 9:00 AM"
  nextRunAt: string  // ISO date string
  status: JobStatus
}

export type ActivityEventType = 'task_completed' | 'task_started' | 'job_run' | 'job_failed' | 'agent_online' | 'agent_offline' | 'error'

export interface ActivityEntry {
  id: string
  agentName: string
  eventType: ActivityEventType
  summary: string     // e.g. "Completed task: Research competitor pricing pages"
  timestamp: string   // ISO date string
  tokensUsed?: number
  costUsd?: number
}

export interface DashboardProps {
  spendSummary: SpendSummary
  agentStatusCounts: AgentStatusCounts
  tasks: Task[]
  scheduledJobs: ScheduledJob[]
  recentActivity: ActivityEntry[]
  /** Navigate to the full Agents page */
  onNavigateToAgents?: () => void
  /** Navigate to the full Tasks page */
  onNavigateToTasks?: () => void
  /** Navigate to the full Jobs page */
  onNavigateToJobs?: () => void
  /** Navigate to the full Activity page */
  onNavigateToActivity?: () => void
  /** Navigate to a specific task in the Tasks page */
  onTaskClick?: (taskId: string) => void
  /** Navigate to a specific job in the Jobs page */
  onJobClick?: (jobId: string) => void
  /** Navigate to Agents page filtered by a specific status */
  onAgentStatusClick?: (status: keyof AgentStatusCounts) => void
}
