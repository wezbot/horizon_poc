# Agents

The Agents section provides a full roster of all configured agents. Users can view agent status, model assignment, current task load, recent job history, and drill into individual agent detail.

## Components

- **`Agents`** — Full page layout with grid/list view toggle and agent detail panel. Accepts all data via `AgentsProps`.

## Props

See `types.ts` for the full interface. Key inputs:

| Prop | Type | Description |
|------|------|-------------|
| `agents` | `Agent[]` | All agents with status, model, stats |
| `onSelectAgent` | `(id: string) => void` | Open agent detail |
| `onCreateAgent` | `() => void` | Trigger new agent flow |
| `onToggleAgent` | `(id: string, enabled: boolean) => void` | Enable/disable agent |

## Sample Data

See `sample-data.json` for realistic mock data to use during development.

## Design Notes

- Agent status is shown with colored pills: active (green), idle (blue), error (red), disabled (muted)
- Agent avatars use initials with a purple tint from `#8B5CF6`
- Detail panel slides in from the right (520px wide, full-height)
- Grid view on desktop, list view on mobile
