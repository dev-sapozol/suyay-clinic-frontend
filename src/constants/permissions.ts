/**
 * permissions.ts — Role-Based Access Control (RBAC) configuration
 *
 * This mirrors the backend's RBAC model so the frontend can make
 * intelligent decisions about what to show/hide without hitting the API.
 *
 * IMPORTANT: Frontend RBAC is UX-level gating only — it improves the
 * experience by not showing irrelevant UI. The real enforcement always
 * happens on the backend. Never trust frontend-only permission checks
 * as a security boundary.
 */

import type { UserRole } from '@/types/global.types'

export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: 'Administrador',
  DOCTOR: 'Médico',
  NURSE: 'Enfermera',
  PATIENT: 'Paciente',
}

export const MODULE_ACCESS: Record<string, UserRole[]> = {
  '/dashboard': ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT'],
  '/dashboard/patients': ['ADMIN', 'DOCTOR', 'NURSE'],
  '/dashboard/doctors': ['ADMIN'],
  '/dashboard/appointments': ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT'],
  '/dashboard/medical-records': ['ADMIN', 'DOCTOR'],
  '/dashboard/prescriptions': ['ADMIN', 'DOCTOR', 'PATIENT'],
  '/dashboard/laboratory': ['ADMIN', 'DOCTOR', 'NURSE'],
  '/dashboard/telemedicine': ['ADMIN', 'DOCTOR', 'PATIENT'],
  '/dashboard/sign-language-ai': ['ADMIN', 'DOCTOR', 'PATIENT'],
  '/dashboard/documents': ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT'],
  '/dashboard/admissions': ['ADMIN', 'NURSE'],
  '/dashboard/billings': ['ADMIN', 'NURSE'],
  '/dashboard/forms': ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT'],
  '/dashboard/care-plans': ['ADMIN', 'DOCTOR', 'PATIENT'],
  '/dashboard/buildings': ['ADMIN'],
  '/dashboard/audit': ['ADMIN'],
}

export const DEFAULT_REDIRECT_BY_ROLE: Record<UserRole, string> = {
  ADMIN: '/dashboard',
  DOCTOR: '/dashboard/appointments',
  NURSE: '/dashboard/appointments',
  PATIENT: '/dashboard/appointments',
}

export function hasAccess(userRoles: UserRole[], allowedRoles: UserRole[]): boolean {
  return userRoles.some((role) => allowedRoles.includes(role))
}

export function getDefaultRedirect(userRoles: UserRole[]): string {
  const priority: UserRole[] = ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT']
  const primaryRole = priority.find((role) => userRoles.includes(role)) ?? 'PATIENT'
  return DEFAULT_REDIRECT_BY_ROLE[primaryRole]
}
