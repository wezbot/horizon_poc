# Data Shapes

This directory contains TypeScript interfaces defining the shape of data that Horizon's UI components expect. These are the "UI data contracts" — what your backend needs to provide to each section.

## Files

- `overview.ts` — All entity types from all 7 sections, organized by section

## How to Use

These interfaces define what props the components accept and what sample data looks like. Your backend doesn't need to match these shapes exactly — you'll transform your API responses to match these shapes before passing them to components.

## Key Principles

1. **Props-based components** — Every component accepts data via props and fires callbacks. No direct API calls inside components.

2. **Simplified views** — Some interfaces are simplified views of richer backend models. For example, `AgentTask` in the Agents section only needs `id`, `title`, and `status` — not the full task record.

3. **String references** — Agents are often referenced by name string (e.g., `agentName: string`) rather than by ID. Your implementation may want to use IDs internally and resolve names for display.

4. **ISO timestamps** — All timestamps are ISO 8601 strings (e.g., `"2026-02-27T08:00:00Z"`).

## Section Data Shapes

| Section | Key Entities |
|---------|-------------|
| Dashboard | SpendSummary, AgentStatusCounts, Task, ScheduledJob, ActivityEntry |
| Agents | Agent, AgentStats, AgentTask, AgentJob |
| Activity | ActivityEntry, EventType |
| Usage | UsageSummaryWindow, DailyUsage, AgentUsage, DateRange |
| Jobs | Job, JobRun, JobSchedule, Skill |
| Tasks | Task, TaskTemplate, Agent |
| Skills | Skill, Agent |
