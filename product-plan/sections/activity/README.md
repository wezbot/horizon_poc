# Activity

The Activity section is a reverse-chronological event feed showing everything that has happened across the agent fleet: task completions, job runs, errors, agent status changes, and skill invocations.

## Components

- **`Activity`** — Full page activity feed with filtering. Accepts all data via `ActivityProps`.

## Props

See `types.ts` for the full interface. Key inputs:

| Prop | Type | Description |
|------|------|-------------|
| `entries` | `ActivityEntry[]` | All activity events, newest first |
| `agents` | `string[]` | Agent names for filter dropdown |
| `eventTypes` | `EventType[]` | Event types for filter dropdown |
| `onLoadMore` | `() => void` | Load older events (pagination) |
| `onAgentFilterChange` | `(agent: string \| null) => void` | Filter by agent |
| `onEventTypeFilterChange` | `(type: EventType \| null) => void` | Filter by event type |

## Sample Data

See `sample-data.json` for realistic mock data to use during development.

## Design Notes

- Event types have distinct color coding (success/green, error/red, warning/yellow, info/blue)
- Each entry shows: timestamp, agent name, event type pill, and description
- Infinite scroll / load more pattern for pagination
- Filters are persistent across sessions (stored in URL params or local state)
