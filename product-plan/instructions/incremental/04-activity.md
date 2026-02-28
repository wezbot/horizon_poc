> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# Milestone 04 — Activity

## Goal

Implement the Activity section: a reverse-chronological event feed showing everything that has happened across the agent fleet.

## Component

```tsx
import { Activity } from './sections/activity/components'
```

## Sample Data

```tsx
import data from './sections/activity/sample-data.json'

<Activity
  entries={data.entries}
  agents={data.agents}
  eventTypes={data.eventTypes}
  onLoadMore={() => fetchMoreActivity()}
  onAgentFilterChange={(agent) => setAgentFilter(agent)}
  onEventTypeFilterChange={(type) => setTypeFilter(type)}
/>
```

## Types

See `sections/activity/types.ts` for all TypeScript interfaces.

## Acceptance Criteria

- [ ] Entries render newest-first
- [ ] Each entry shows: timestamp, agent name, event type pill (color coded), description
- [ ] Agent filter dropdown filters entries; "All Agents" clears filter
- [ ] Event type filter filters entries; "All Types" clears filter
- [ ] Both filters can be active simultaneously
- [ ] "Load more" trigger calls `onLoadMore()`
- [ ] Empty states for no activity and for no-results-matching-filter are distinct
- [ ] Responsive: filter controls stack gracefully on mobile

## UI Tests

See `sections/activity/tests.md` for full UI behavior specs.
