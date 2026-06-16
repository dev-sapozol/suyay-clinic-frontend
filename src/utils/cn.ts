import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * cn — Class Name utility
 *
 * Combines clsx (conditional classes) with tailwind-merge (conflict resolution).
 * This is the standard pattern for Tailwind + TypeScript projects.
 *
 * Why both?
 * - clsx handles conditional logic: cn('base', isActive && 'active', { disabled: isDisabled })
 * - twMerge resolves Tailwind conflicts: cn('p-4', 'p-8') → 'p-8' (not 'p-4 p-8')
 *
 * Example:
 *   cn('rounded px-4 py-2', variant === 'primary' && 'bg-blue-700', className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
