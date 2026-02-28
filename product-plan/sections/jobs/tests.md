# Jobs — UI Behavior Specs

## Tab Navigation
- [ ] Three tabs: Scheduled, Failed, Completed
- [ ] Tab labels show live counts in parentheses matching filtered results
- [ ] Failed tab uses a red underline color instead of the primary orange
- [ ] Switching tabs resets the status filter but preserves agent filter

## Scheduled Tab
- [ ] Shows jobs where `status !== 'failed'`
- [ ] Columns: Job (title + schedule), Agent, Next Run, Last Run, Status, Toggle
- [ ] Status pills: Scheduled (blue), Running (yellow), Disabled (muted)
- [ ] Toggle switch calls `onToggleJob(id, enabled)` without triggering row selection
- [ ] Clicking a row (anywhere except the toggle) calls `onSelectJob(id)`

## Failed Tab
- [ ] Shows jobs where `status === 'failed'`
- [ ] Same columns as Scheduled tab
- [ ] Empty state shown when no failed jobs

## Completed Tab
- [ ] Shows historical `completedRuns` records
- [ ] Columns: Job, Agent, Started At, Duration, Status
- [ ] Run status pills: Success (green), Failed (red), Running (yellow)
- [ ] Duration formatted as `Xm Ys` or `Xs`

## Filter Bar
- [ ] Agent filter dropdown available on all tabs
- [ ] Status filter dropdown available on Scheduled and Completed tabs (not Failed)
- [ ] Period toggle: All / Today / 7d / 30d — filters by date relevance
- [ ] Filters persist when switching tabs

## New Job Button
- [ ] "New Job" button calls `onNewJob()`

## Job Detail Form
- [ ] Back button calls `onCancel()`
- [ ] Title and Agent fields are required-feeling (no empty submission feedback needed in design)
- [ ] Schedule type toggle: "Frequency" or "Cron"
  - [ ] Frequency mode shows "Every N [unit]" inputs
  - [ ] Cron mode shows a single cron expression input with helper text
  - [ ] Timezone dropdown available in both modes
- [ ] Action type toggle: "Prompt" or "Skill"
  - [ ] Prompt mode shows a textarea
  - [ ] Skill mode shows a skill selector dropdown; selected skill name shown below
- [ ] "Save Changes" / "Create Job" calls `onSave(payload)`
- [ ] "Delete Job" button only shown for existing jobs; calls `onDelete(id)`
- [ ] Cancel button calls `onCancel()`

## Dark Mode
- [ ] All status pills visible in dark mode
- [ ] Toggle switches have visible on/off states
- [ ] Form inputs have visible borders and text in dark mode
