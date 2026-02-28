'use client'
import type { NavItem } from './AppShell'
import { shellColors } from './AppShell'

interface MainNavProps {
  items: NavItem[]
  collapsed: boolean
  onNavigate?: (href: string) => void
}

export function MainNav({ items, collapsed, onNavigate }: MainNavProps) {
  const C = shellColors

  return (
    <nav className="px-2">
      <ul className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.href}>
              <button
                onClick={() => onNavigate?.(item.href)}
                className="w-full flex items-center gap-3 rounded-md transition-colors text-left"
                style={{
                  padding: collapsed ? '9px 12px' : '9px 12px',
                  backgroundColor: item.isActive ? `${C.primary}18` : 'transparent',
                  color: item.isActive ? C.primary : C.textSecondary,
                  borderLeft: item.isActive
                    ? `2px solid ${C.primary}`
                    : '2px solid transparent',
                }}
                title={collapsed ? item.label : undefined}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                {!collapsed && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
