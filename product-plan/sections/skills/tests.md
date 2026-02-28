# Skills — UI Behavior Specs

## Page Header
- [ ] Title "Skills" and subtitle render
- [ ] "New Skill" button opens the slide-over panel in create mode (skill = null)
- [ ] Skill count label shows total number of skills

## View Toggle
- [ ] "All Skills" and "Per Agent" toggle buttons
- [ ] Active view has orange background

### All Skills View
- [ ] Skills render as a responsive grid (1 col mobile, 2 col sm, 3 col lg)
- [ ] Empty state shows "No skills yet" message with instruction
- [ ] Each card shows: skill name, scope badge, 2-line content preview

### Per Agent View
- [ ] Global skills group renders first with a globe icon badge
- [ ] Per-agent groups render below, one section per agent that has skills
- [ ] Each group shows agent avatar (initials), agent name, and skill count
- [ ] Skills within each group use the same card component

## Skill Cards
- [ ] Global skills show an orange "Global" scope badge with globe SVG icon
- [ ] Agent-specific skills show a purple badge with the agent's name
- [ ] Clicking a card calls `setSelectedSkill(skill)` which opens the panel in read mode
- [ ] Card hover state changes background and border color

## Slide-Over Panel — Read Mode
- [ ] Panel slides in from right; backdrop appears
- [ ] Panel header shows scope badge and skill name
- [ ] Panel body shows the skill content as a `<pre>` block (monospace, readable)
- [ ] "Edit" button in footer enters edit mode
- [ ] Close (X) button dismisses the panel
- [ ] Clicking backdrop dismisses the panel

## Slide-Over Panel — Edit Mode
- [ ] Name text input
- [ ] Scope toggle: "Global" or "Agent-specific"
- [ ] When "Agent-specific" is selected, an Agent dropdown appears
- [ ] Skill content textarea (markdown, resizable)
- [ ] "Save Changes" / "Create Skill" calls `onSave(data)` then closes panel
- [ ] Cancel returns to read mode (for existing) or closes panel (for new)
- [ ] "Delete" button shows for existing skills; requires confirmation before calling `onDelete(id)`

## Dark Mode
- [ ] Panel backdrop dimming is visible in dark mode
- [ ] Panel background, borders, and text are all readable
- [ ] Scope badge colors (orange / purple) are legible on dark backgrounds
- [ ] Textarea and input backgrounds are visible in dark mode
