# Application Shell

The shell provides the persistent navigation chrome that wraps all sections of Horizon.

## Components

- `AppShell.tsx` — Main layout wrapper with collapsible sidebar and mobile hamburger menu
- `MainNav.tsx` — Sidebar navigation list with active state indicators
- `UserMenu.tsx` — User avatar and sign out dropdown
- `index.ts` — Re-exports for all shell components

## Design

The shell uses a left sidebar layout:

- **Desktop:** Fixed-width sidebar (220px expanded, 56px collapsed) + main content area
- **Mobile:** Hidden sidebar, top bar with hamburger menu, slide-in drawer

**Sidebar contents (top to bottom):**
1. Logo mark + "HORIZON" wordmark
2. Navigation items (7 sections)
3. Collapse toggle (desktop only)
4. Theme toggle (light/dark)
5. User menu (avatar + name, sign out dropdown)

## Theming

The shell reads CSS custom properties for all colors via `var(--sd-*)` tokens. These are defined in the `shellColors` object in `AppShell.tsx` and shared with `MainNav` and `UserMenu` via import.

**Required CSS variables:**
- `--sd-bg` — Page background
- `--sd-elevated` — Sidebar and card background
- `--sd-surface` — Input and hover surface
- `--sd-border` — Border color
- `--sd-text-primary` — Primary text
- `--sd-text-secondary` — Secondary text
- `--sd-text-disabled` — Disabled/muted text

See `product-plan/design-system/tokens.css` for the full token mapping.

## Usage

```tsx
import { AppShell } from './shell/components'
import { LayoutDashboard, Bot, Activity } from 'lucide-react'

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, isActive: true },
  { label: 'Agents',    href: '/agents',    icon: Bot },
  { label: 'Activity',  href: '/activity',  icon: Activity },
  // ... more items
]

function App() {
  return (
    <AppShell
      navigationItems={navItems}
      user={{ name: 'Your Name' }}
      onNavigate={(href) => router.push(href)}
      onLogout={() => signOut()}
    >
      <YourSectionComponent />
    </AppShell>
  )
}
```

## Navigation Items

The shell expects 7 nav items corresponding to Horizon's sections:

| Label | href | Suggested Icon |
|-------|------|----------------|
| Dashboard | `/dashboard` | `LayoutDashboard` |
| Agents | `/agents` | `Bot` |
| Activity | `/activity` | `Activity` |
| Usage | `/usage` | `BarChart2` |
| Jobs | `/jobs` | `Clock` |
| Tasks | `/tasks` | `CheckSquare` |
| Skills | `/skills` | `Zap` |

All icons are from `lucide-react`.
