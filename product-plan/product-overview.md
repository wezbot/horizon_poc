# Horizon — Product Overview

## Summary

Horizon is a personal mission control dashboard for your AI agent fleet. It gives you a single pane of glass to manage, monitor, and direct all your AI agents — seeing what they're doing, what they've done, and how much they're spending.

**Core problem it solves:** As AI agent usage grows, tracking what agents are doing and what it costs becomes increasingly complex. Horizon centralizes all agent activity, scheduling, and cost tracking in one place.

## Planned Sections

1. **Dashboard** — Command center with spend summary, fleet status, recent tasks, scheduled jobs, and activity feed
2. **Agents** — Agent fleet management grid with individual status, usage stats, and current task visibility
3. **Activity** — Chronological event log of all agent operations with search, filters, and detailed log output
4. **Usage** — Token and spend analytics with daily charts, date filtering, and per-agent breakdown
5. **Jobs** — Scheduled job management with create/edit forms, status tracking, and run history
6. **Tasks** — Kanban board for managing agent tasks with priority, assignment, and template support
7. **Skills** — Reusable instruction library with global and per-agent scoped skills

## Product Entities

- **Agent** — An AI agent in the fleet with a name, model, status, and usage stats
- **Activity** — A log entry for an event an agent performed (task start/complete, job run, error, etc.)
- **Job** — A scheduled task that runs an agent on a recurring schedule (frequency or cron)
- **Task** — A work item assigned to an agent with status, priority, and due date
- **Skill** — A reusable instruction definition that agents can execute (global or agent-scoped)
- **UsageRecord** — A daily usage record with token count and spend for an agent

## Design System

**Colors:**
- Primary: `#FF6B2B` (orange) — buttons, active states, key accents
- Secondary: `#8B5CF6` (purple) — tags, highlights, secondary elements
- Neutral: Stone (Tailwind) — backgrounds, text, borders

**Typography:**
- Heading/Body: Space Grotesk
- Code/Technical: JetBrains Mono

## Implementation Sequence

Build Horizon in milestones:

1. **Shell** — Set up design tokens and application shell
2. **Dashboard** — Command center overview
3. **Agents** — Agent fleet management
4. **Activity** — Event log and monitoring
5. **Usage** — Cost analytics
6. **Jobs** — Scheduled automation
7. **Tasks** — Work management
8. **Skills** — Reusable instructions

Each milestone has a dedicated instruction document in `product-plan/instructions/incremental/`.
