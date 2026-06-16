/**
 * Input.tsx — Reusable Form Input Component
 *
 * A labeled input with support for left/right icons, error messages,
 * helper text, and full forwarded ref support for react-hook-form.
 *
 * The focus ring uses the accent teal color (#0FB5AE) to give inputs
 * a distinctive "active state" consistent with the brand palette.
 */

import * as React from 'react'
import { cn } from '@/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helper?: string
  leftElement?: React.ReactNode
  rightElement?: React.ReactNode
  containerClassName?: string
}


export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helper,
      leftElement,
      rightElement,
      containerClassName,
      className,
      id,
      ...props
    },
    ref,
  ) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    const hasError = Boolean(error)

    return (
      <div className={cn('flex flex-col gap-1.5', containerClassName)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[#0F1E2D]"
          >
            {label}
            {props.required && (
              <span className="ml-1 text-red-500" aria-label="requerido">
                *
              </span>
            )}
          </label>
        )}

        {/* Input wrapper — positions left/right elements */}
        <div className="relative flex items-center">
          {/* Left element (icon, prefix) */}
          {leftElement && (
            <div
              className="pointer-events-none absolute left-3 flex items-center text-[#4A6580]"
              aria-hidden="true"
            >
              {leftElement}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            aria-invalid={hasError}
            aria-describedby={
              hasError
                ? `${inputId}-error`
                : helper
                  ? `${inputId}-helper`
                  : undefined
            }
            className={cn(
              'w-full rounded-xl border bg-white px-3 py-2.5',
              'font-sans text-sm text-[#0F1E2D] placeholder:text-[#94A3B8]',
              'transition-all duration-150',
              'border-slate-200 shadow-[0_1px_2px_0_rgba(6,51,84,0.04)]',
              'focus:border-[#0FB5AE] focus:outline-none focus:ring-2 focus:ring-[#0FB5AE]/20',
              hasError && 'border-red-400 focus:border-red-400 focus:ring-red-400/20',
              'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400',
              leftElement && 'pl-10',
              rightElement && 'pr-10',
              className,
            )}
            {...props}
          />

          {/* Right element (show/hide toggle, clear button) */}
          {rightElement && (
            <div className="absolute right-3 flex items-center">{rightElement}</div>
          )}
        </div>

        {/* Error message */}
        {hasError && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="flex items-center gap-1 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        )}

        {/* Helper text — only shown when no error */}
        {helper && !hasError && (
          <p id={`${inputId}-helper`} className="text-xs text-[#4A6580]">
            {helper}
          </p>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'
