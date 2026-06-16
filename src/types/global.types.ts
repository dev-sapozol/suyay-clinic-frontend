export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface ApiErrorResponse {
  message: string
  statusCode: number
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
}

export type UserRole = 'ADMIN' | 'DOCTOR' | 'PATIENT' | 'NURSE'

export interface AuthUser {
  id: string
  email: string
  firstname: string
  lastname: string
  documentType: string
  documentNumber: string
  phone?: string
  avatarUrl?: string
  isActive: boolean
  roles: UserRole[]
  createdAt: string
  updatedAt: string
}

export interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: UserRole[]
}

export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type Awaited<T> = T extends Promise<infer U> ? U : T
