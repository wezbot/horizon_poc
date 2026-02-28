> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# Milestone 03 — Agents

## Goal

Implement the Agents section: a roster of all configured agents with status, model, task/job stats, and a slide-over detail panel.

## Component

```tsx
import { Agents } from './sections/agents/components'
```

## Sample Data

```tsx
import data from './sections/agents/sample-data.json'

<Agents
  agents={data.agents}
  onSelectAgent={(id) => setSelectedAgentId(id)}
  onCreateAgent={() => setShowCreateForm(true)}
  onToggleAgent={(id, enabled) => updateAgent(id, { enabled })}
/>
```

## Types

See `sections/agents/types.ts` for all TypeScript interfaces.

## Acceptance Criteria

- [ ] Agent cards render in a responsive grid
- [ ] Each card shows: initials avatar (purple tint), name, status pill, model name, task count, job count
- [ ] Status pills are color coded (active/green, idle/blue, error/red, disabled/muted)
- [ ] Clicking a card calls `onSelectAgent(id)`
- [ ] Detail panel slides in from the right with full agent info
- [ ] Panel close (X) and backdrop click dismiss the panel
- [ ] "New Agent" button calls `onCreateAgent()`
- [ ] Toggle switch in card/detail calls `onToggleAgent(id, enabled)` without row-selection side effect
- [ ] Empty state shown when `agents` is empty
- [ ] Responsive: grid collapses on mobile; panel is full-width on mobile

## UI Tests

See `sections/agents/tests.md` for full UI behavior specs.
