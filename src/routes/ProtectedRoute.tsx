import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore, selectIsAuthenticated, selectUser } from '@/store/auth.store'
import { hasAccess } from '@/constants/permissions'
import type { UserRole } from '@/types/global.types'

interface ProtectedRouteProps {
  allowedRoles?: UserRole[]
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps = {}) {
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const user = useAuthStore(selectUser)
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`}
        state={{ from: location }}
        replace
      />
    )
  }

  if (allowedRoles && user && !hasAccess(user.roles, allowedRoles)) {
    return (
      <Navigate
        to="/dashboard"
        state={{ accessDenied: true, attemptedPath: location.pathname }}
        replace
      />
    )
  }
  return <Outlet />
}
