# Skills

The Skills section manages reusable capability definitions that can be assigned to agents or made globally available. Each skill contains a markdown document describing what the agent should do and how. Skills can be scoped globally (available to all agents) or to a specific agent.

## Components

- **`SkillsList`** — Grid view of all skills with slide-over panel for viewing/editing. Accepts all data via `SkillsListProps`.

## Props

| Prop | Type | Description |
|------|------|-------------|
| `skills` | `Skill[]` | All skill definitions |
| `agents` | `{ name: string; initials: string }[]` | Agents for scope assignment |
| `onSave` | `(skill: Partial<Skill> & { id?: string }) => void` | Create or update callback |
| `onDelete` | `(id: string) => void` | Delete callback |

## Sample Data

See `sample-data.json` for realistic mock data to use during development.

## Design Notes

- Two views: "All Skills" (flat grid) and "Per Agent" (grouped by agent with global section first)
- Skill cards show: name, scope badge (Global in orange, agent name in purple), content preview (2-line clamp)
- Clicking a card opens a slide-over panel (full read mode by default)
- Panel has Edit button to enter edit mode; Save/Cancel footer actions
- Scope toggle in edit mode: "Global" or "Agent-specific" (shows agent dropdown when agent-specific)
- Skill content is a freeform markdown textarea displayed as a `<pre>` block in read mode
- New Skill button opens panel in edit mode directly
