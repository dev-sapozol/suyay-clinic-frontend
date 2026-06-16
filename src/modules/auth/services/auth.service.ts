import { api } from '@/services/api'
import type { ApiResponse } from '@/types/global.types'
import type { AuthUser } from '@/types/global.types'
import type { LoginRequest, LoginResponse, RefreshTokenResponse } from '../types/auth.types'

export const authService = {
  /**
   * POST /auth/login
   * Sends email + password, receives a user object and a JWT access token.
   * The token is handed to the auth store by the useLogin hook — this function
   * is only responsible for the network call.
   */
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<ApiResponse<LoginResponse>>('/auth/login', data)
    return response.data.data
  },

  /**
   * POST /auth/logout
   * Invalidates the session on the server side (e.g. blacklists the token).
   * The auth store is cleared by the caller (useLogin / DashboardLayout),
   * not here, to keep the service free of side effects on global state.
   */
  logout: async (): Promise<void> => {
    await api.post('/auth/logout')
  },

  /**
   * GET /auth/me
   * Returns the currently authenticated user's full profile.
   * Useful for hydrating the auth store on app load if you want to verify the
   * stored token is still valid without waiting for a protected API call to fail.
   */
  getMe: async (): Promise<AuthUser> => {
    const response = await api.get<ApiResponse<AuthUser>>('/auth/me')
    return response.data.data
  },

  /**
   * POST /auth/refresh
   * Exchanges a valid (not-yet-expired) token for a new one with a
   * refreshed expiry window. Called proactively before a token expires
   * to keep the session alive during long work sessions.
   *
   * TODO: Wire this into an Axios request interceptor that checks
   * `expiresAt` from the auth store and calls refresh if < 5 min remain.
   */
  refreshToken: async (): Promise<RefreshTokenResponse> => {
    const response = await api.post<ApiResponse<RefreshTokenResponse>>('/auth/refresh')
    return response.data.data
  },
}
