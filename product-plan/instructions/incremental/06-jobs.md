> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# Milestone 06 — Jobs

## Goal

Implement the Jobs section: managing recurring scheduled work across the agent fleet, with tabbed views for Scheduled, Failed, and Completed runs, plus a create/edit form.

## Components

```tsx
import { JobsList, JobDetail } from './sections/jobs/components'
```

## Sample Data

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

// Detail view
<JobDetail
  job={selectedJob}  // null for new job
  agents={data.agentNames}
  skills={data.skills}
  onSave={(payload) => saveJob(payload)}
  onCancel={() => setSelectedJobId(undefined)}
  onDelete={(id) => deleteJob(id)}
/>
```

## Types

See `sections/jobs/types.ts` for all TypeScript interfaces.

## Acceptance Criteria

### JobsList
- [ ] Three tabs: Scheduled, Failed, Completed — each with a count badge
- [ ] Failed tab underline is red instead of orange
- [ ] Scheduled tab: shows jobs with `status !== 'failed'`; columns include enable/disable toggle
- [ ] Toggle calls `onToggleJob` without triggering row selection
- [ ] Row click calls `onSelectJob(id)`
- [ ] Completed tab: shows `completedRuns` with run status, duration
- [ ] Filter bar: Agent dropdown + Status dropdown (varies by tab) + Period toggle (All/Today/7d/30d)
- [ ] "New Job" button calls `onNewJob()`

### JobDetail
- [ ] "Jobs" back button calls `onCancel()`
- [ ] Schedule type toggle: Frequency (Every N [unit]) or Cron (expression + helper text)
- [ ] Timezone dropdown in both schedule modes
- [ ] Action type toggle: Prompt (textarea) or Skill (dropdown)
- [ ] When Skill is selected, shows skill name confirmation below dropdown
- [ ] "Create Job" / "Save Changes" calls `onSave(payload)`
- [ ] "Delete Job" shown only for existing jobs; calls `onDelete(id)`
- [ ] Cancel calls `onCancel()`

## UI Tests

See `sections/jobs/tests.md` for full UI behavior specs.
