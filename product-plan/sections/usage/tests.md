# Usage — UI Behavior Specs

## Summary Cards
- [ ] Three cards render: Today, Last 7 Days, This Month
- [ ] Each card shows spend (dollar amount) and token count
- [ ] Large number formatting: `$12.34`, `1.2M tokens`, `480K tokens`
- [ ] Cards are 3-column on `sm:` and above, stacked on mobile

## Date Range Filter
- [ ] From and To date pickers default to the range of available `dailyUsage` data
- [ ] "Apply" button calls `onDateRangeChange({ from, to })` and filters the chart and table
- [ ] Chart updates to show only days within the applied range

## Agent and Model Filters
- [ ] Agent dropdown shows all values from `agents` prop
- [ ] Model dropdown shows all values from `models` prop
- [ ] Selecting an agent calls `onAgentFilterChange(name)`; selecting "All" calls with `null`
- [ ] Selecting a model calls `onModelFilterChange(name)`; selecting "All" calls with `null`
- [ ] Agent Breakdown table filters by active agent/model selection

## Daily Usage Chart
- [ ] Bar chart renders one group per day in the filtered range
- [ ] "Spend" mode shows orange bars proportional to spend
- [ ] "Tokens" mode shows purple bars proportional to token count
- [ ] "Both" mode shows two side-by-side bars per day
- [ ] Hovering a day column highlights it and shows date + values in the legend area
- [ ] X-axis shows first, middle, and last date labels only

## Agent Breakdown Table
- [ ] Columns: Agent, Model, Tokens, Spend, % of Total, Avg/Run
- [ ] % of Total column shows a fill bar + percentage label
- [ ] Rows are filtered by active agent/model filters
- [ ] "— filtered" label appears in table header when filters are active
- [ ] Empty state row shown when no agents match filters

## Dark Mode
- [ ] Chart bars and legend are visible in dark mode
- [ ] Table rows have visible hover states
