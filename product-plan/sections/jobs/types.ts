export type JobStatus = 'scheduled' | 'running' | 'failed' | 'disabled'

export type RunStatus = 'success' | 'failed' | 'running'

export type ScheduleType = 'cron' | 'frequency'

export type FrequencyUnit = 'minutes' | 'hours' | 'days' | 'weeks'

export interface JobSchedule {
  type: ScheduleType
  /** Raw cron expression, e.g. "0 8 * * 1-5". Only present when type is "cron". */
  cronExpression?: string
  /** Numeric interval, e.g. 6. Only present when type is "frequency". */
  frequencyValue?: number
  /** Time unit for the frequency interval. Only present when type is "frequency". */
  frequencyUnit?: FrequencyUnit
  timezone: string
  /** Human-readable description of the schedule, e.g. "Weekdays at 8:00 AM ET" */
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

export interface Skill {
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

export interface JobsListProps {
  jobs: Job[]
  completedRuns: JobRun[]
  /** Called when the user clicks a job row to open its detail screen */
  onSelectJob?: (jobId: string) => void
  /** Called when the user clicks "New Job" */
  onNewJob?: () => void
  /** Called when the user toggles a job's enabled/disabled state inline */
  onToggleJob?: (jobId: string, enabled: boolean) => void
}

export interface JobDetailProps {
  /** The job to display. Null when creating a new job. */
  job: Job | null
  agents: string[]
  skills: Skill[]
  /** Called when the user saves the job (create or update) */
  onSave?: (job: Partial<Job>) => void
  /** Called when the user cancels and returns to the list */
  onCancel?: () => void
  /** Called when the user deletes the job. Only relevant for existing jobs. */
  onDelete?: (jobId: string) => void
}
