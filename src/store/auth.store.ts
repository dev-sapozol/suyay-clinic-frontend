/**
 * auth.store.ts — Authentication State Management
 *
 * Zustand store that holds the authenticated user, their JWT token,
 * and helper actions. Persisted to localStorage via the `persist`
 * middleware so the session survives page refreshes.
 *
 * ─ Why Zustand over Context + useReducer?
 *   Context re-renders the entire subtree on every state change. For auth
 *   state (which every component might read), that's expensive. Zustand
 *   uses a selector pattern so components only re-render when the specific
 *   slice of state they care about actually changes.
 *
 * ─ Security note:
 *   localStorage is vulnerable to XSS attacks. For a production medical
 *   system, the gold standard is httpOnly cookies (the server sets the
 *   cookie, JS can't read it, XSS can't steal it). This localStorage
 *   approach is acceptable for MVP/development. Upgrade path:
 *   → Remove persist middleware
 *   → Switch backend to set-cookie with httpOnly + Secure + SameSite=Strict
 *   → Frontend just checks if a /me endpoint returns a user (session cookie
 *     is sent automatically by the browser)
 */

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { AuthUser } from '@/types/global.types'

interface AuthState {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

interface AuthActions {
  setAuth: (user: AuthUser, token: string) => void
  clearAuth: () => void
  setLoading: (loading: boolean) => void
  updateUser: (updates: Partial<AuthUser>) => void
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      setAuth: (user, token) => {
        set({ user, token, isAuthenticated: true, isLoading: false })
      },

      clearAuth: () => {
        set({ user: null, token: null, isAuthenticated: false, isLoading: false })
      },

      setLoading: (loading) => {
        set({ isLoading: loading })
      },

      updateUser: (updates) => {
        const current = get().user
        if (!current) return
        set({ user: { ...current, ...updates } })
      },
    }),

    {
      name: 'suyay-auth',
      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)

export const selectUser = (state: AuthState & AuthActions) => state.user
export const selectToken = (state: AuthState & AuthActions) => state.token
export const selectIsAuthenticated = (state: AuthState & AuthActions) => state.isAuthenticated
export const selectIsLoading = (state: AuthState & AuthActions) => state.isLoading
export const selectUserRoles = (state: AuthState & AuthActions) => state.user?.roles ?? []
