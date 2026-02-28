# Dashboard

The Dashboard is the landing screen for Horizon. It provides an at-a-glance view of the entire agent fleet: live spend, agent status counts, recent activity, upcoming scheduled jobs, and open tasks.

## Components

- **`Dashboard`** — Full page layout. Accepts all data via `DashboardProps`.

## Props

See `types.ts` for the full interface. Key inputs:

| Prop | Type | Description |
|------|------|-------------|
| `spendSummary` | `SpendSummary` | Today / 7-day / month spend totals |
| `agentStatusCounts` | `AgentStatusCounts` | Count of agents per status |
| `recentActivity` | `ActivityEntry[]` | Latest events across the fleet |
| `upcomingJobs` | `ScheduledJob[]` | Jobs scheduled to run next |
| `openTasks` | `Task[]` | Tasks currently not done |
| `onNavigate` | `(section: string) => void` | Called when user taps a section shortcut |

## Sample Data

See `sample-data.json` for realistic mock data to use during development.

## Design Notes

- Dark-first design with `var(--sd-*)` CSS tokens
- Primary accent: `#FF6B2B` (orange), Secondary: `#8B5CF6` (purple)
- JetBrains Mono for all numbers and code strings
- Space Grotesk for headings and body text
- Responsive: single column on mobile, multi-column grid on tablet/desktop
