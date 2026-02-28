> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# Milestone 02 — Dashboard

## Goal

Implement the Dashboard section: the main landing screen showing fleet-wide status at a glance.

## Component

Use the `Dashboard` component from `sections/dashboard/components/`. It is a self-contained, props-driven page layout.

```tsx
import { Dashboard } from './sections/dashboard/components'
```

## Sample Data

Use `sections/dashboard/sample-data.json` to wire up initial data. In production, replace with real API data.

```tsx
import data from './sections/dashboard/sample-data.json'

<Dashboard
  spendSummary={data.spendSummary}
  agentStatusCounts={data.agentStatusCounts}
  recentActivity={data.recentActivity}
  upcomingJobs={data.upcomingJobs}
  openTasks={data.openTasks}
  onNavigate={(section) => router.push(`/${section}`)}
/>
```

## Types

See `sections/dashboard/types.ts` for all TypeScript interfaces.

## Acceptance Criteria

- [ ] Three spend summary cards render (Today, Last 7 Days, This Month) with dollar amounts and token counts
- [ ] Agent status counts render with color indicators
- [ ] Recent activity feed shows the latest events
- [ ] Upcoming jobs section shows next scheduled runs
- [ ] Open tasks section shows non-done tasks
- [ ] "View all" links call `onNavigate` with the correct section id
- [ ] All sections show empty states when their data arrays are empty
- [ ] Fully responsive: single column on mobile, multi-column on tablet/desktop
- [ ] Dark mode: all text is readable, all elements are visible

## UI Tests

See `sections/dashboard/tests.md` for full UI behavior specs.
