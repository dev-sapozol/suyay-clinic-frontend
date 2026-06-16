/**
 * api.ts — Centralized HTTP Client
 *
 * This module creates and exports a single configured Axios instance used
 * by every service in the application. Centralizing it here means:
 *
 *  1. The base URL is set once (from .env), not scattered across services.
 *  2. The Authorization header is attached automatically via an interceptor
 *     so services don't need to think about it.
 *  3. 401 responses are handled in one place: clear auth state and redirect
 *     to /login, preventing "zombie sessions" where the token is expired but
 *     the user is still looking at private pages.
 *
 * IMPORTANT: This file only configures the HTTP client.
 * The actual API calls (login, getPatients, etc.) live in their respective
 * module services (e.g., src/modules/auth/services/auth.service.ts).
 */

import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const stored = localStorage.getItem('suyay-auth')
    if (stored) {
      try {
        const { state } = JSON.parse(stored) as { state: { token: string | null } }
        if (state?.token) {
          config.headers.Authorization = `Bearer ${state.token}`
        }
      } catch {
        // Malformed storage — ignore, let the request go through unauthenticated
      }
    }
    return config
  },
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('suyay-auth')

      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login?session=expired'
      }
    }

    return Promise.reject(error)
  },
)

export default api
