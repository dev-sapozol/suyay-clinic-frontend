/**
 * DashboardSidebar.tsx — Dashboard Sidebar Navigation (Stub)
 *
 * This is a functional stub that will be fully built out as part of
 * the Dashboard module. For now it renders the sidebar items from
 * navigation.ts filtered by the current user's roles.
 *
 * The sidebar respects the spec's requirement that each role sees
 * only its permitted modules — RBAC filtering happens here.
 */

import { NavLink } from 'react-router-dom'
import { DASHBOARD_SIDEBAR_ITEMS } from '@/constants/navigation'
import { useAuthStore, selectUser } from '@/store/auth.store'
import { cn } from '@/utils'

interface DashboardSidebarProps {
  /** Controlled from DashboardLayout — whether the sidebar is expanded on mobile */
  isOpen?: boolean
  onClose?: () => void
}

export function DashboardSidebar({ isOpen = true, onClose }: DashboardSidebarProps) {
  const user = useAuthStore(selectUser)
  const userRoles = user?.roles ?? []

  // Filter sidebar items to only the ones the current user's roles allow
  const visibleItems = DASHBOARD_SIDEBAR_ITEMS.filter((item) =>
    item.roles.some((role) => userRoles.includes(role as never)),
  )

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200 bg-white',
          'transition-transform duration-300 lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="Navegación del dashboard"
      >
        {/* Header */}
        <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#063354]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M12 2v20M2 12h20" />
            </svg>
          </span>
          <span className="font-serif text-lg font-semibold text-[#063354]">Suyay Clinic</span>
        </div>

        {/* Navigation */}
        <nav className="scrollbar-thin flex-1 overflow-y-auto p-3">
          <ul className="space-y-0.5" role="list">
            {visibleItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end={item.href === '/dashboard'}
                  className={({ isActive }) =>
                    cn(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all',
                      isActive
                        ? 'bg-[#063354] font-medium text-white'
                        : 'text-[#4A6580] hover:bg-slate-100 hover:text-[#063354]',
                    )
                  }
                >
                  {/* Icon placeholder — will use lucide-react icons in Dashboard module */}
                  <span
                    className="h-4 w-4 shrink-0 rounded bg-current opacity-60"
                    aria-hidden="true"
                  />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* User info at bottom */}
        {user && (
          <div className="border-t border-slate-200 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#063354]/10 text-xs font-semibold text-[#063354]">
                {user.firstname[0]}
                {user.lastname[0]}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#0F1E2D]">
                  {user.firstname} {user.lastname}
                </p>
                <p className="truncate text-xs text-[#4A6580]">{user.email}</p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
