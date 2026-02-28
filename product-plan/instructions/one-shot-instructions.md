> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# One-Shot Implementation Instructions

This document combines all 8 milestones for implementing Horizon in a single session. Implement them in order; each milestone builds on the previous.

---

## Milestone 01 — Application Shell

### Goal
Implement the persistent application shell: collapsible sidebar navigation, top bar (mobile), user menu, and the layout that wraps all section content.

### Shell Components
Use the components from `shell/components/`:
- `AppShell` — Root layout with sidebar collapse, mobile menu, and dark/light theme toggle
- `MainNav` — Navigation item list
- `UserMenu` — User avatar + sign-out dropdown

### CSS Token Setup
Add to your global stylesheet:

```css
:root {
  --sd-bg: #0f0f11;
  --sd-elevated: #18181b;
  --sd-surface: #1f1f23;
  --sd-surface-hover: #26262b;
  --sd-border: rgba(255,255,255,0.08);
  --sd-border-light: rgba(255,255,255,0.13);
  --sd-text-primary: #f4f4f5;
  --sd-text-secondary: #a1a1aa;
  --sd-text-disabled: #52525b;
}

.light {
  --sd-bg: #fafaf9;
  --sd-elevated: #ffffff;
  --sd-surface: #f5f5f4;
  --sd-surface-hover: #e7e5e4;
  --sd-border: rgba(0,0,0,0.08);
  --sd-border-light: rgba(0,0,0,0.13);
  --sd-text-primary: #18181b;
  --sd-text-secondary: #71717a;
  --sd-text-disabled: #a1a1aa;
}
```

### Nav Items
```ts
const navItems = [
  { id: 'dashboard', label: 'Dashboard',  icon: <LayoutDashboard size={18} />, href: '/dashboard' },
  { id: 'agents',    label: 'Agents',     icon: <Bot size={18} />,             href: '/agents'    },
  { id: 'activity',  label: 'Activity',   icon: <Activity size={18} />,        href: '/activity'  },
  { id: 'usage',     label: 'Usage',      icon: <BarChart2 size={18} />,       href: '/usage'     },
  { id: 'jobs',      label: 'Jobs',       icon: <Clock size={18} />,           href: '/jobs'      },
  { id: 'tasks',     label: 'Tasks',      icon: <CheckSquare size={18} />,     href: '/tasks'     },
  { id: 'skills',    label: 'Skills',     icon: <Zap size={18} />,             href: '/skills'    },
]
```

### Acceptance Criteria
- [ ] Sidebar renders all 7 nav items with icons and labels
- [ ] Active nav item highlighted with primary color
- [ ] Sidebar collapses to icon-only (56px) with tooltip on hover when collapsed
- [ ] Mobile: sidebar hidden, hamburger opens it as an overlay
- [ ] Theme toggle switches dark/light by toggling `.light` class on `<html>`
- [ ] User menu shows avatar (initials fallback), name, email, sign-out button

---

## Milestone 02 — Dashboard

### Goal
At-a-glance fleet overview: spend, status counts, activity, upcoming jobs, open tasks.

### Component
```tsx
import { Dashboard } from './sections/dashboard/components'
```

### Usage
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

### Acceptance Criteria
- [ ] Three spend cards: Today, Last 7 Days, This Month (dollar amount + token count)
- [ ] Agent status counts with color indicators
- [ ] Recent activity, upcoming jobs, open tasks sections
- [ ] "View all" links call `onNavigate` with correct section id
- [ ] Empty states for each section
- [ ] Responsive (single col mobile, multi-col desktop)

See `sections/dashboard/tests.md` for full specs.

---

## Milestone 03 — Agents

### Goal
Agent roster with status, model, stats, and a detail slide-over panel.

### Component
```tsx
import { Agents } from './sections/agents/components'
```

### Usage
```tsx
import data from './sections/agents/sample-data.json'

<Agents
  agents={data.agents}
  onSelectAgent={(id) => setSelectedAgentId(id)}
  onCreateAgent={() => setShowCreateForm(true)}
  onToggleAgent={(id, enabled) => updateAgent(id, { enabled })}
/>
```

### Acceptance Criteria
- [ ] Agent grid with initials avatars, status pills, model, task/job counts
- [ ] Clicking a card opens detail slide-over panel
- [ ] Panel close (X) and backdrop click dismiss it
- [ ] Enable/disable toggle calls `onToggleAgent` without selecting the agent
- [ ] "New Agent" calls `onCreateAgent()`
- [ ] Empty state when no agents

See `sections/agents/tests.md` for full specs.

---

## Milestone 04 — Activity

### Goal
Reverse-chronological event feed with filtering.

### Component
```tsx
import { Activity } from './sections/activity/components'
```

### Usage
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

### Acceptance Criteria
- [ ] Events newest-first with timestamp, agent, event type pill (color coded), description
- [ ] Agent and event type filters; both can be active simultaneously
- [ ] Load more trigger calls `onLoadMore()`
- [ ] Distinct empty states for no data vs. no filter match

See `sections/activity/tests.md` for full specs.

---

## Milestone 05 — Usage

### Goal
Token and spend analytics: summary cards, daily chart, agent breakdown table.

### Component
```tsx
import { Usage } from './sections/usage/components'
```

### Usage
```tsx
import data from './sections/usage/sample-data.json'

<Usage
  summary={data.summary}
  dailyUsage={data.dailyUsage}
  agentBreakdown={data.agentBreakdown}
  agents={data.agents}
  models={data.models}
  onDateRangeChange={(range) => setDateRange(range)}
  onAgentFilterChange={(agent) => setAgentFilter(agent)}
  onModelFilterChange={(model) => setModelFilter(model)}
/>
```

### Acceptance Criteria
- [ ] Three summary cards with spend + token count
- [ ] Date range filter (From/To + Apply) updates chart
- [ ] Chart mode: Spend / Tokens / Both; hover shows exact values
- [ ] Agent Breakdown table with fill bar for % of total; filtered by active filters
- [ ] "— filtered" indicator in table header when filters active

See `sections/usage/tests.md` for full specs.

---

## Milestone 06 — Jobs

### Goal
Recurring scheduled work: tabbed list, enable/disable toggle, create/edit form.

### Components
```tsx
import { JobsList, JobDetail } from './sections/jobs/components'
```

### Usage
```tsx
import data from './sections/jobs/sample-data.json'

// List view
<JobsList
  jobs={data.jobs}
  completedRuns={data.completedRuns}
  onSelectJob={(id) => setSelectedJobId(id)}
  onNewJob={() => setSelectedJobId(null)}
  onToggleJob={(id, enabled) => updateJob(id, { enabled })}
/>

// Detail / create form
<JobDetail
  job={selectedJob}  // null = new
  agents={data.agentNames}
  skills={data.skills}
  onSave={(payload) => saveJob(payload)}
  onCancel={() => setSelectedJobId(undefined)}
  onDelete={(id) => deleteJob(id)}
/>
```

### Acceptance Criteria
- [ ] Tabs: Scheduled / Failed (red underline) / Completed, each with count
- [ ] Toggle calls `onToggleJob` without row selection
- [ ] Filter bar: Agent, Status, Period (All/Today/7d/30d)
- [ ] Schedule toggle: Frequency or Cron; Timezone dropdown in both
- [ ] Action toggle: Prompt or Skill; skill confirmation text shown
- [ ] Delete shown only for existing jobs

See `sections/jobs/tests.md` for full specs.

---

## Milestone 07 — Tasks

### Goal
One-off agent assignments on a Kanban board with drag-and-drop and templates.

### Components
```tsx
import { TaskBoard, TaskDetail } from './sections/tasks/components'
```

### Usage
```tsx
import data from './sections/tasks/sample-data.json'

<TaskBoard
  tasks={data.tasks}
  templates={data.templates}
  agents={data.agents}
  onSelectTask={(id) => setSelectedTaskId(id)}
  onStatusChange={(id, status) => updateTaskStatus(id, status)}
  onCreateTask={() => setSelectedTaskId(null)}
  onUseTemplate={(id) => prefillFromTemplate(id)}
  onEditTemplate={(id) => editTemplate(id)}
  onDeleteTemplate={(id) => deleteTemplate(id)}
/>

<TaskDetail
  task={selectedTask}  // null = new
  agents={data.agents}
  onSave={(payload) => saveTask(payload)}
  onSaveAsTemplate={(id) => saveAsTemplate(id)}
  onDelete={(id) => deleteTask(id)}
  onCancel={() => setSelectedTaskId(undefined)}
/>
```

### Acceptance Criteria
- [ ] Kanban board: 4 status columns (Scheduled/Queue/In Progress/Done)
- [ ] Per Agent view: one column per agent
- [ ] Drag-and-drop calls `onStatusChange`; drop zone highlights on drag-over
- [ ] Task cards: priority pill, title, agent avatar+name, due date (red if overdue)
- [ ] Templates tab: table with Use/Edit/Delete
- [ ] TaskDetail: priority buttons, "Save as Template", inline delete confirmation

See `sections/tasks/tests.md` for full specs.

---

## Milestone 08 — Skills

### Goal
Library of reusable markdown capability definitions, global or agent-scoped.

### Component
```tsx
import { SkillsList } from './sections/skills/components'
```

### Usage
```tsx
import data from './sections/skills/sample-data.json'

<SkillsList
  skills={data.skills}
  agents={data.agents}
  onSave={(skill) => saveSkill(skill)}
  onDelete={(id) => deleteSkill(id)}
/>
```

### Acceptance Criteria
- [ ] View toggle: All Skills (flat grid) / Per Agent (grouped)
- [ ] Skill cards: name, scope badge (orange Global / purple agent name), 2-line preview
- [ ] Slide-over panel: read mode (pre block) and edit mode (name, scope, agent, textarea)
- [ ] Global scope badge has globe SVG icon
- [ ] Panel slides from right with 0.28s transition; backdrop dismisses it
- [ ] "New Skill" opens panel in edit mode
- [ ] Delete requires inline confirmation

See `sections/skills/tests.md` for full specs.
