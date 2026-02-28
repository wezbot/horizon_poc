# Activity — UI Behavior Specs

## Event Feed
- [ ] Activity entries render in reverse-chronological order (newest at top)
- [ ] Each entry shows: relative or formatted timestamp, agent name, event type pill, description text
- [ ] Event type pills are color coded: task_complete (green), job_run (blue), error (red), agent_status_change (yellow), skill_invoked (purple)
- [ ] Long descriptions truncate or wrap gracefully

## Filtering
- [ ] Agent filter dropdown shows all unique agent names from `agents` prop
- [ ] Selecting an agent calls `onAgentFilterChange(agentName)` and filters the visible entries
- [ ] Selecting "All Agents" calls `onAgentFilterChange(null)` and clears the filter
- [ ] Event type filter shows all unique event types from `eventTypes` prop
- [ ] Selecting an event type calls `onEventTypeFilterChange(type)` and filters the visible entries
- [ ] Selecting "All Types" calls `onEventTypeFilterChange(null)` and clears the filter
- [ ] Both filters can be active simultaneously

## Pagination / Load More
- [ ] A "Load more" button or trigger appears when more entries may be available
- [ ] Clicking it calls `onLoadMore()`

## Empty State
- [ ] When `entries` is empty (or all filtered out), a message is shown
- [ ] Empty state for "no results matching filters" is distinct from "no activity yet"

## Responsive Layout
- [ ] Feed is readable on mobile (320px)
- [ ] Filter controls stack or collapse gracefully on small screens

## Dark Mode
- [ ] All event type pill colors are readable in dark mode
- [ ] Timestamps and secondary text have sufficient contrast
