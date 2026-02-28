> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# Milestone 08 — Skills

## Goal

Implement the Skills section: a library of reusable capability definitions. Skills can be global (available to all agents) or scoped to a specific agent. Each skill contains a markdown document.

## Component

```tsx
import { SkillsList } from './sections/skills/components'
```

## Sample Data

```tsx
import data from './sections/skills/sample-data.json'

<SkillsList
  skills={data.skills}
  agents={data.agents}
  onSave={(skill) => saveSkill(skill)}
  onDelete={(id) => deleteSkill(id)}
/>
```

## Types

See `sections/skills/types.ts` for all TypeScript interfaces.

## Acceptance Criteria

### Skills List
- [ ] Page header with title, subtitle, skill count, and "New Skill" button
- [ ] View toggle: "All Skills" (flat grid) and "Per Agent" (grouped)
- [ ] All Skills: responsive grid (1/2/3 cols), empty state with instruction
- [ ] Per Agent: "Global" group first (orange globe badge), then one group per agent
- [ ] Each skill card shows: name, scope badge, 2-line content preview (markdown stripped)
- [ ] Card hover changes background and border color

### Slide-Over Panel — Read Mode
- [ ] Opens when a card is clicked or "New Skill" is pressed
- [ ] Header: scope badge + skill name (or "New Skill")
- [ ] Body: skill content as `<pre>` block in JetBrains Mono
- [ ] Footer: Edit button (existing skills), close X
- [ ] Backdrop click and X dismiss the panel
- [ ] Panel transition: slides from right (0.28s ease)

### Slide-Over Panel — Edit Mode
- [ ] Name input, Scope toggle (Global / Agent-specific)
- [ ] Agent dropdown appears when "Agent-specific" is selected
- [ ] Skill content textarea (resizable, monospace)
- [ ] Save calls `onSave(data)` and closes panel
- [ ] Cancel: returns to read mode (existing) or closes (new)
- [ ] Delete shows inline confirmation; "Yes, delete" calls `onDelete(id)` and closes panel

## UI Tests

See `sections/skills/tests.md` for full UI behavior specs.
