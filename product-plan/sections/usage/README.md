# Usage

The Usage section tracks token consumption and API spend across the entire agent fleet. It includes summary cards, a daily usage bar chart with hover tooltips, and a per-agent breakdown table with filtering.

## Components

- **`Usage`** — Full page usage analytics. Accepts all data via `UsageProps`.

## Props

See `types.ts` for the full interface. Key inputs:

| Prop | Type | Description |
|------|------|-------------|
| `summary` | `UsageSummary` | Today / 7-day / month totals |
| `dailyUsage` | `DailyUsage[]` | Per-day spend and token data |
| `agentBreakdown` | `AgentUsage[]` | Per-agent spend and token data |
| `agents` | `string[]` | Agent names for filter dropdown |
| `models` | `string[]` | Model names for filter dropdown |
| `onDateRangeChange` | `(range: DateRange) => void` | Notify parent of date range change |
| `onAgentFilterChange` | `(agent: string \| null) => void` | Filter by agent |
| `onModelFilterChange` | `(model: string \| null) => void` | Filter by model |

## Sample Data

See `sample-data.json` for realistic mock data to use during development.

## Design Notes

- Summary cards use JetBrains Mono for large number display
- Bar chart uses orange (`#FF6B2B`) for spend, purple (`#8B5CF6`) for tokens
- Hover state on chart bars shows date + exact values in a legend row
- "Both" chart mode renders two side-by-side bars per day
- Table rows have a proportional fill bar for % of total
