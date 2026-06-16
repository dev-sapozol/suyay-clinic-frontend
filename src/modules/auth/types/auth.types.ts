import type { AuthUser } from '@/types/global.types'

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: AuthUser
  accessToken: string
  expiresAt: string
}
export interface RefreshTokenResponse {
  accessToken: string
  expiresAt: string
}

export interface LoginFormData {
  email: string
  password: string
}
