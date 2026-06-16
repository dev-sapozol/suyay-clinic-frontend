/**
 * Alert.tsx — Contextual Alert Component
 *
 * Used for inline feedback: form submission errors, success confirmations,
 * and informational notices. Supports four semantic variants that follow
 * accessibility conventions (role="alert" for errors, role="status" for info).
 */

import * as React from 'react'
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import { cn } from '@/utils'

export type AlertVariant = 'error' | 'success' | 'warning' | 'info'

export interface AlertProps {
  variant?: AlertVariant
  title?: string
  children: React.ReactNode
  dismissible?: boolean
  onClose?: () => void
  className?: string
}

const variantConfig: Record<
  AlertVariant,
  {
    containerClass: string
    iconClass: string
    titleClass: string
    textClass: string
    Icon: React.ElementType
    role: 'alert' | 'status'
  }
> = {
  error: {
    containerClass: 'border-red-200 bg-red-50',
    iconClass: 'text-red-500',
    titleClass: 'text-red-800',
    textClass: 'text-red-700',
    Icon: AlertCircle,
    role: 'alert',
  },
  success: {
    containerClass: 'border-emerald-200 bg-emerald-50',
    iconClass: 'text-emerald-500',
    titleClass: 'text-emerald-800',
    textClass: 'text-emerald-700',
    Icon: CheckCircle2,
    role: 'status',
  },
  warning: {
    containerClass: 'border-amber-200 bg-amber-50',
    iconClass: 'text-amber-500',
    titleClass: 'text-amber-800',
    textClass: 'text-amber-700',
    Icon: TriangleAlert,
    role: 'alert',
  },
  info: {
    containerClass: 'border-blue-200 bg-blue-50',
    iconClass: 'text-blue-500',
    titleClass: 'text-blue-800',
    textClass: 'text-blue-700',
    Icon: Info,
    role: 'status',
  },
}

export function Alert({
  variant = 'info',
  title,
  children,
  dismissible = false,
  onClose,
  className,
}: AlertProps) {
  const { containerClass, iconClass, titleClass, textClass, Icon, role } = variantConfig[variant]

  return (
    <div
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
      className={cn(
        'flex gap-3 rounded-xl border p-4 text-sm',
        containerClass,
        className,
      )}
    >
      {/* Icon */}
      <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', iconClass)} aria-hidden="true" />

      {/* Content */}
      <div className="flex-1">
        {title && <p className={cn('mb-0.5 font-semibold', titleClass)}>{title}</p>}
        <div className={cn('leading-relaxed', textClass)}>{children}</div>
      </div>

      {/* Dismiss button */}
      {dismissible && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar alerta"
          className={cn(
            'mt-0.5 h-4 w-4 shrink-0 rounded opacity-70 hover:opacity-100',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current',
            iconClass,
          )}
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
