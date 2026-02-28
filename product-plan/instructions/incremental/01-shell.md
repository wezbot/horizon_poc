> **Product**: Horizon — Personal mission control for an AI agent fleet
> **Design system**: Primary `#FF6B2B` (orange-500), Secondary `#8B5CF6` (violet-500), Neutral: Stone palette. Fonts: Space Grotesk (headings/body), JetBrains Mono (numbers/code). Dark-first UI using `var(--sd-*)` CSS tokens.
> **Tech**: React, TypeScript, Tailwind CSS v4. No `tailwind.config.js`. Props-based components only.

---

# Milestone 01 — Application Shell

## Goal

Implement the persistent application shell: collapsible sidebar navigation, top bar (mobile), user menu, and the layout that wraps all section content.

## Shell Components

The `shell/components/` directory contains ready-to-use shell components. Integrate them directly:

- `AppShell` — Root layout. Handles sidebar collapse state, mobile menu, and dark/light theme toggle.
- `MainNav` — Navigation item list rendered inside the sidebar.
- `UserMenu` — User avatar + sign-out dropdown at the bottom of the sidebar.

### CSS Token Setup

The shell uses `var(--sd-*)` CSS custom properties. Add the following to your global stylesheet (or `tokens.css`):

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

### Navigation Items

Configure the nav with these items:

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

## Usage Example

```tsx
<AppShell
  navItems={navItems}
  activeItemId="dashboard"
  user={{ name: 'Alex', email: 'alex@example.com', avatarUrl: null }}
  onSignOut={() => signOut()}
>
  {/* section content here */}
</AppShell>
```

## Acceptance Criteria

- [ ] Sidebar renders all 7 nav items with icons and labels
- [ ] Active nav item is highlighted with the primary color
- [ ] Sidebar collapses to icon-only mode (56px wide) on toggle; label tooltips appear on hover when collapsed
- [ ] Sidebar is hidden on mobile; hamburger button in top bar shows/hides it as an overlay
- [ ] Theme toggle switches between dark (default) and light modes by toggling a `.light` class on `<html>`
- [ ] User menu shows avatar (initials fallback), name, email, and a sign-out button
- [ ] Shell layout fills the full viewport; section content scrolls independently
