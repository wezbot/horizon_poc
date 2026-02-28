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

export interface UsageProps {
  summary: UsageSummaryWindow
  dailyUsage: DailyUsage[]
  agentBreakdown: AgentUsage[]
  /** List of agent names for the filter dropdown */
  agents: string[]
  /** List of model IDs for the model filter dropdown */
  models: string[]
  /** Called when the user applies a new custom date range */
  onDateRangeChange?: (range: DateRange) => void
  /** Called when the user selects an agent filter; null means "all agents" */
  onAgentFilterChange?: (agentName: string | null) => void
  /** Called when the user selects a model filter; null means "all models" */
  onModelFilterChange?: (model: string | null) => void
}
