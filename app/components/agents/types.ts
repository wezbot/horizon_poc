export type AgentStatus = 'running' | 'idle' | 'offline'

export type AgentTaskStatus = 'pending' | 'in_progress' | 'done' | 'blocked'

export type JobStatus = 'active' | 'paused'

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
  status: JobStatus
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

export interface AgentsProps {
  agents: Agent[]
  /** Called when the user clicks an agent card */
  onAgentSelect?: (agentId: string) => void
  /** Called when the user closes the detail panel */
  onDetailClose?: () => void
  /** Called when the user clicks a task in the detail panel */
  onTaskClick?: (taskId: string) => void
  /** Called when the user clicks a scheduled job in the detail panel */
  onJobClick?: (jobId: string) => void
}
