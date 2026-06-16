/**
 * Button.tsx — Reusable Button Component
 *
 * Supports three variants (primary, secondary, ghost), three sizes,
 * a loading state with spinner, and full forwarded ref support so it
 * works inside form libraries like react-hook-form.
 */

import * as React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}


const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: [
    'bg-[#063354] text-white',
    'hover:bg-[#042A4B]',
    'active:bg-[#021624]',
    'shadow-sm hover:shadow',
    'disabled:bg-[#063354]/50',
  ].join(' '),

  secondary: [
    'bg-white text-[#063354] border border-slate-200',
    'hover:bg-slate-50 hover:border-slate-300',
    'active:bg-slate-100',
    'shadow-sm',
    'disabled:opacity-50',
  ].join(' '),

  ghost: [
    'bg-transparent text-[#063354]',
    'hover:bg-slate-100',
    'active:bg-slate-200',
    'disabled:opacity-50',
  ].join(' '),

  danger: [
    'bg-red-600 text-white',
    'hover:bg-red-700',
    'active:bg-red-800',
    'shadow-sm',
    'disabled:bg-red-400',
  ].join(' '),
}

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-8 px-3 text-sm gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-base gap-2 rounded-xl',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        className={cn(
          'inline-flex items-center justify-center font-sans font-medium',
          'transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FB5AE] focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed',
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      >
        {/* Loading spinner replaces left icon */}
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon && <span aria-hidden="true">{leftIcon}</span>
        )}

        {children}

        {rightIcon && !isLoading && <span aria-hidden="true">{rightIcon}</span>}
      </button>
    )
  },
)

Button.displayName = 'Button'
