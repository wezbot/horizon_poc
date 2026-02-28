# Dashboard — UI Behavior Specs

## Spend Summary Cards
- [ ] Three cards render: Today, Last 7 Days, This Month
- [ ] Each card displays a dollar amount (e.g. `$12.34`) in large monospace font
- [ ] Each card displays a token count (e.g. `1.2M tokens`) below the dollar amount
- [ ] Cards are stacked vertically on mobile, side-by-side in a 3-column grid on `sm:` and above

## Agent Status Counts
- [ ] Status counts render for: active, idle, error, disabled
- [ ] Each status has a distinct color indicator
- [ ] Clicking a status count navigates to the Agents section (calls `onNavigate('agents')`)

## Recent Activity Feed
- [ ] Displays the most recent activity entries
- [ ] Each entry shows: timestamp, agent name, event type pill, description
- [ ] "View all" link calls `onNavigate('activity')`
- [ ] Empty state shows a message when no activity exists

## Upcoming Jobs
- [ ] Displays jobs with upcoming `nextRunAt` values
- [ ] Shows job title, agent name, and next run time
- [ ] "View all" link calls `onNavigate('jobs')`
- [ ] Empty state shows a message when no upcoming jobs exist

## Open Tasks
- [ ] Displays tasks that are not in `done` status
- [ ] Shows task title, agent name, priority pill
- [ ] "View all" link calls `onNavigate('tasks')`
- [ ] Empty state shows a message when no open tasks exist

## Responsive Layout
- [ ] All sections are readable on mobile (320px width)
- [ ] Grid layouts collapse to single column on mobile
- [ ] No horizontal overflow on any viewport width

## Dark Mode
- [ ] All text is readable against background in dark mode
- [ ] Borders and dividers are visible in dark mode
- [ ] Colored accents (orange primary, purple secondary) render correctly
