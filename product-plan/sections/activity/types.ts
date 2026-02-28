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
  timestamp: string   // ISO date string
  tokensUsed: number
  costUsd: number
  /** Raw log lines shown in the detail panel (monospace, scrollable) */
  rawLog: string[]
}

export interface ActivityProps {
  entries: ActivityEntry[]
  /** All agent names available for the agent filter dropdown */
  agents: string[]
  /** All event types available for the event type filter dropdown */
  eventTypes: EventType[]
  /** Called when the user selects an entry to view its detail */
  onEntrySelect?: (entryId: string) => void
  /** Called when the user closes the detail panel */
  onDetailClose?: () => void
}
