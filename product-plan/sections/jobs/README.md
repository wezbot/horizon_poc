# Jobs

The Jobs section manages recurring scheduled work across the agent fleet. Jobs can be configured with a frequency or cron schedule and assigned to an agent with either a free-form prompt or a named skill as their action.

## Components

- **`JobsList`** — Tabbed list view (Scheduled / Failed / Completed) with filters. Accepts all data via `JobsListProps`.
- **`JobDetail`** — Create/edit form for a single job. Accepts data via `JobDetailProps`.

## Props

### JobsList

| Prop | Type | Description |
|------|------|-------------|
| `jobs` | `Job[]` | All scheduled jobs |
| `completedRuns` | `JobRun[]` | Historical run records |
| `onSelectJob` | `(id: string) => void` | Open job detail |
| `onNewJob` | `() => void` | Trigger new job form |
| `onToggleJob` | `(id: string, enabled: boolean) => void` | Enable/disable a job |

### JobDetail

| Prop | Type | Description |
|------|------|-------------|
| `job` | `Job \| null` | Existing job to edit, or `null` for new |
| `agents` | `string[]` | Agent names for assignment dropdown |
| `skills` | `Skill[]` | Available skills for action selection |
| `onSave` | `(job: Partial<Job>) => void` | Save callback |
| `onCancel` | `() => void` | Cancel / back callback |
| `onDelete` | `(id: string) => void` | Delete callback |

## Sample Data

See `sample-data.json` for realistic mock data to use during development.

## Design Notes

- Three tabs: Scheduled (active/upcoming), Failed (last run failed), Completed (run history)
- Failed tab uses a red underline instead of the primary orange
- Enable/disable toggle in the job row; clicking anywhere else selects the job
- Schedule form toggles between "Frequency" (every N minutes/hours/days/weeks) and "Cron" expression
- Action form toggles between "Prompt" (freeform text) and "Skill" (select from list)
