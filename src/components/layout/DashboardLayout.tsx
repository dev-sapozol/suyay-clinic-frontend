/**
 * DashboardLayout.tsx — Private Dashboard Shell
 *
 * The outer wrapper that all authenticated pages render inside.
 * Provides the sidebar, a top header bar, and the main content area.
 *
 * The sidebar is collapsible on mobile (hamburger menu) and always
 * visible on large screens, following the spec's "sidebar colapsable"
 * responsive requirement.
 *
 * This is a functional stub — the header and sidebar will be enriched
 * as we build the Dashboard module. The skeleton is complete enough
 * for auth redirect testing right now.
 */

import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'
import { DashboardSidebar } from './DashboardSidebar'
import { useAuthStore, selectUser } from '@/store/auth.store'
import { Button } from '@/components/ui'

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const user = useAuthStore(selectUser)
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const navigate = useNavigate()

  const handleLogout = () => {
    clearAuth()
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#F7F9FC]">
      {/* Sidebar */}
      <DashboardSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main column — header + content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top header bar */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
          {/* Mobile hamburger */}
          <button
            type="button"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menú"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Page breadcrumb area — modules will populate this later */}
          <div className="hidden lg:block" />

          {/* Right side: user greeting + logout */}
          <div className="flex items-center gap-4">
            {user && (
              <span className="hidden text-sm text-[#4A6580] sm:inline">
                Bienvenido,{' '}
                <span className="font-medium text-[#0F1E2D]">{user.firstname}</span>
              </span>
            )}
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<LogOut className="h-4 w-4" />}
              onClick={handleLogout}
            >
              Cerrar sesión
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main
          className="scrollbar-thin flex-1 overflow-y-auto p-4 lg:p-6"
          id="main-content"
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
