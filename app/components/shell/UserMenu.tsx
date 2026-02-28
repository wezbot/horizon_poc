'use client'
import { useState } from 'react'
import { LogOut } from 'lucide-react'
import type { AppShellUser } from './AppShell'
import { shellColors } from './AppShell'

interface UserMenuProps {
  user?: AppShellUser
  collapsed: boolean
  onLogout?: () => void
}

export function UserMenu({ user, collapsed, onLogout }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const C = shellColors

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'OP'

  return (
    <div className="relative px-2 py-2">
      <button
        onClick={() => !collapsed && setOpen(!open)}
        className="w-full flex items-center gap-3 rounded-md transition-colors"
        style={{
          padding: collapsed ? '8px 12px' : '8px 10px',
          color: C.textSecondary,
        }}
        title={collapsed ? (user?.name ?? 'Operator') : undefined}
      >
        {/* Avatar */}
        <div
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold overflow-hidden"
          style={{ backgroundColor: `${C.secondary}28`, color: C.secondary }}
        >
          {user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          ) : (
            initials
          )}
        </div>

        {!collapsed && (
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-medium truncate" style={{ color: C.textPrimary }}>
              {user?.name ?? 'Operator'}
            </p>
          </div>
        )}
      </button>

      {/* Dropdown */}
      {open && !collapsed && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            className="absolute bottom-full left-2 right-2 mb-1 rounded-lg z-20 py-1 shadow-2xl"
            style={{
              backgroundColor: C.bgSurface,
              border: `1px solid ${C.border}`,
            }}
          >
            <button
              onClick={() => {
                setOpen(false)
                onLogout?.()
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors text-left"
              style={{ color: C.textSecondary }}
            >
              <LogOut className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              Sign out
            </button>
          </div>
        </>
      )}
    </div>
  )
}
