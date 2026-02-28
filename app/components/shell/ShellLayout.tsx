'use client'
import { usePathname, useRouter } from 'next/navigation'
import { AppShell } from './AppShell'
import { LayoutDashboard, Bot, Activity, BarChart2, Clock, CheckSquare, Zap } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Agents',    href: '/agents',    icon: Bot },
  { label: 'Activity',  href: '/activity',  icon: Activity },
  { label: 'Usage',     href: '/usage',     icon: BarChart2 },
  { label: 'Jobs',      href: '/jobs',      icon: Clock },
  { label: 'Tasks',     href: '/tasks',     icon: CheckSquare },
  { label: 'Skills',    href: '/skills',    icon: Zap },
]

export function ShellLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const navItems = NAV_ITEMS.map(item => ({
    ...item,
    isActive: pathname === item.href || pathname.startsWith(item.href + '/'),
  }))
  return (
    <AppShell
      navigationItems={navItems}
      user={{ name: 'Operator' }}
      onNavigate={(href) => router.push(href)}
    >
      {children}
    </AppShell>
  )
}
