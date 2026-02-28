> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# Milestone 05 — Usage

## Goal

Implement the Usage section: token consumption and API spend analytics with date filtering, a daily bar chart, and an agent breakdown table.

## Component

```tsx
import { Usage } from './sections/usage/components'
```

## Sample Data

```tsx
import data from './sections/usage/sample-data.json'

<Usage
  summary={data.summary}
  dailyUsage={data.dailyUsage}
  agentBreakdown={data.agentBreakdown}
  agents={data.agents}
  models={data.models}
  onDateRangeChange={(range) => setDateRange(range)}
  onAgentFilterChange={(agent) => setAgentFilter(agent)}
  onModelFilterChange={(model) => setModelFilter(model)}
/>
```

## Types

See `sections/usage/types.ts` for all TypeScript interfaces.

## Acceptance Criteria

- [ ] Three summary cards: Today, Last 7 Days, This Month — each with spend + token count
- [ ] From/To date pickers default to the data range; "Apply" filters the chart
- [ ] Agent and Model filter dropdowns filter the Agent Breakdown table
- [ ] Bar chart renders one column group per day
- [ ] Chart mode toggle: Spend (orange bars) / Tokens (purple bars) / Both (side-by-side)
- [ ] Hovering a column highlights it and shows exact values in the legend row
- [ ] X-axis shows first, middle, and last dates only
- [ ] Agent Breakdown table: Agent, Model, Tokens, Spend, % of Total (with fill bar), Avg/Run
- [ ] "— filtered" indicator appears in table header when filters are active
- [ ] Empty row shown when no agents match current filters

## UI Tests

See `sections/usage/tests.md` for full UI behavior specs.
