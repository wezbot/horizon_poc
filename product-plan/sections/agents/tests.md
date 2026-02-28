# Agents — UI Behavior Specs

## Agent Grid / List
- [ ] All agents render as cards in a responsive grid
- [ ] Each card shows: agent name, initials avatar, status pill, model name, task count, job count
- [ ] Status pills are color coded: active (green), idle (blue), error (red), disabled (muted)
- [ ] Clicking a card calls `onSelectAgent(id)`

## Agent Detail Panel
- [ ] Panel slides in from the right when an agent is selected
- [ ] Panel shows: agent name, status, model, description, recent tasks, recent jobs
- [ ] Close button (X) calls `onSelectAgent` with no argument or dismisses the panel
- [ ] Backdrop click dismisses the panel
- [ ] Panel is full-screen on mobile

## Create Agent
- [ ] "New Agent" button calls `onCreateAgent()`

## Enable / Disable
- [ ] Toggle switch in agent card/detail calls `onToggleAgent(id, enabled)`
- [ ] Disabled agents show as muted/greyed out

## Empty State
- [ ] When `agents` is empty, a helpful empty state message renders
- [ ] Empty state includes a "Create your first agent" call to action

## Responsive Layout
- [ ] Grid collapses to 1 or 2 columns on mobile
- [ ] Detail panel is full-width on mobile (bottom sheet or full screen)

## Dark Mode
- [ ] All text is readable in dark mode
- [ ] Agent avatar backgrounds and initials are legible
