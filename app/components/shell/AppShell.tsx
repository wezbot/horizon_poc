'use client'
/*
 * AppShell.tsx — Horizon Application Shell
 *
 * Main layout wrapper with collapsible sidebar and mobile drawer.
 *
 * THEMING
 * -------
 * This component uses `var(--sd-*)` CSS custom properties for all colors.
 * Map your design tokens to these variables in your global CSS.
 * See product-plan/design-system/tokens.css for the full mapping.
 *
 * Required CSS variables:
 *   --sd-bg            Page background
 *   --sd-elevated      Sidebar / card background
 *   --sd-surface       Input / hover surface
 *   --sd-border        Border color
 *   --sd-text-primary  Primary text
 *   --sd-text-secondary Secondary text
 *   --sd-text-disabled Disabled / muted text
 *
 * USAGE
 * -----
 * <AppShell
 *   navigationItems={navItems}
 *   user={{ name: 'Alice' }}
 *   onNavigate={(href) => router.push(href)}
 *   onLogout={() => signOut()}
 * >
 *   <YourSection />
 * </AppShell>
 */
import { useState, useEffect } from 'react'
import { PanelLeftClose, PanelLeftOpen, Menu, Sun, Moon } from 'lucide-react'
import { MainNav } from './MainNav'
import { UserMenu } from './UserMenu'

export interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  isActive?: boolean
}

export interface AppShellUser {
  name: string
  avatarUrl?: string
}

export interface AppShellProps {
  children: React.ReactNode
  navigationItems: NavItem[]
  user?: AppShellUser
  onNavigate?: (href: string) => void
  onLogout?: () => void
}

export const shellColors = {
  bgBase:        'var(--sd-bg)',
  bgElevated:    'var(--sd-elevated)',
  bgSurface:     'var(--sd-surface)',
  textPrimary:   'var(--sd-text-primary)',
  textSecondary: 'var(--sd-text-secondary)',
  textDisabled:  'var(--sd-text-disabled)',
  border:        'var(--sd-border)',
  primary:       '#FF6B2B',
  secondary:     '#8B5CF6',
}

export function AppShell({
  children,
  navigationItems,
  user,
  onNavigate,
  onLogout,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true
    const stored = localStorage.getItem('theme')
    if (stored === 'light') return false
    if (stored === 'dark') return true
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Keep isDark in sync with external theme changes (e.g. the header toggle)
  useEffect(() => {
    const sync = () => {
      const stored = localStorage.getItem('theme')
      if (stored === 'light') setIsDark(false)
      else if (stored === 'dark') setIsDark(true)
      else setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
    const interval = setInterval(sync, 200)
    return () => clearInterval(interval)
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    const theme = next ? 'dark' : 'light'
    localStorage.setItem('theme', theme)
    document.documentElement.classList.toggle('dark', next)
  }

  const handleNavigate = (href: string) => {
    setMobileOpen(false)
    onNavigate?.(href)
  }

  const C = shellColors

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ backgroundColor: C.bgBase, fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 lg:hidden bg-black/60"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          'flex flex-col shrink-0 z-30',
          'fixed inset-y-0 left-0 lg:relative lg:translate-x-0',
          'transition-all duration-200 ease-in-out',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
        style={{
          width: collapsed ? '56px' : '220px',
          backgroundColor: C.bgElevated,
          borderRight: `1px solid ${C.border}`,
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-3 h-14 shrink-0 overflow-hidden"
          style={{
            padding: collapsed ? '0 14px' : '0 20px',
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <div
            className="shrink-0 w-7 h-7 rounded flex items-center justify-center font-bold text-xs"
            style={{ backgroundColor: C.primary, color: C.bgBase }}
          >
            H
          </div>
          {!collapsed && (
            <span
              className="font-semibold text-sm whitespace-nowrap"
              style={{ color: C.textPrimary, letterSpacing: '0.14em' }}
            >
              HORIZON
            </span>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-2">
          <MainNav items={navigationItems} collapsed={collapsed} onNavigate={handleNavigate} />
        </div>

        {/* Bottom section */}
        <div style={{ borderTop: `1px solid ${C.border}` }}>
          {/* Collapse toggle — desktop only */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex w-full items-center gap-3 transition-colors"
            style={{
              padding: collapsed ? '10px 16px' : '10px 20px',
              color: C.textDisabled,
            }}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            ) : (
              <PanelLeftClose className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            )}
            {!collapsed && <span className="text-xs">Collapse</span>}
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="hidden lg:flex w-full items-center gap-3 transition-colors"
            style={{
              padding: collapsed ? '10px 16px' : '10px 20px',
              color: C.textDisabled,
            }}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <Sun className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            ) : (
              <Moon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            )}
            {!collapsed && (
              <span className="text-xs">{isDark ? 'Light mode' : 'Dark mode'}</span>
            )}
          </button>

          <UserMenu user={user} collapsed={collapsed} onLogout={onLogout} />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <div
          className="lg:hidden flex items-center gap-3 h-14 px-4 shrink-0"
          style={{
            backgroundColor: C.bgElevated,
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1.5 rounded transition-colors"
            style={{ color: C.textSecondary }}
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <span
            className="font-semibold text-sm"
            style={{ color: C.textPrimary, letterSpacing: '0.14em' }}
          >
            HORIZON
          </span>
        </div>

        {/* Content area */}
        <main className="flex-1 overflow-auto" style={{ backgroundColor: C.bgBase }}>
          {children}
        </main>
      </div>
    </div>
  )
}
