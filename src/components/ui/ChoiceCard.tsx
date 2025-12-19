'use client'

import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

export interface ChoiceCardProps {
  title: string
  description: string
  icon?: LucideIcon
  selected?: boolean
  onClick: () => void
  variant?: 'default' | 'highlight' | 'warning' | 'danger'
  className?: string
}

export function ChoiceCard({
  title,
  description,
  icon: Icon,
  selected,
  onClick,
  variant = 'default',
  className,
}: ChoiceCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left p-6 rounded-xl border-2 transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2',
        {
          // Default variant
          'border-nav bg-white hover:border-primary/50 focus:ring-primary':
            variant === 'default' && !selected,
          'border-primary bg-primary-50 shadow-md focus:ring-primary':
            variant === 'default' && selected,

          // Highlight variant
          'border-pine/30 bg-moss/10 hover:border-pine focus:ring-pine':
            variant === 'highlight' && !selected,
          'border-pine bg-moss/30 shadow-md focus:ring-pine':
            variant === 'highlight' && selected,

          // Warning variant
          'border-luminance/30 bg-candela/10 hover:border-luminance focus:ring-luminance':
            variant === 'warning' && !selected,
          'border-luminance bg-candela/30 shadow-md focus:ring-luminance':
            variant === 'warning' && selected,

          // Danger variant
          'border-red-200 bg-red-50/50 hover:border-red-400 focus:ring-red-500':
            variant === 'danger' && !selected,
          'border-red-500 bg-red-100 shadow-md focus:ring-red-500':
            variant === 'danger' && selected,
        },
        className
      )}
    >
      <div className="flex items-start gap-4">
        {Icon && (
          <div
            className={cn('p-3 rounded-lg', {
              'bg-primary-100 text-primary': variant === 'default',
              'bg-pine/10 text-pine': variant === 'highlight',
              'bg-luminance/20 text-dark': variant === 'warning',
              'bg-red-100 text-red-600': variant === 'danger',
            })}
          >
            <Icon className="h-6 w-6" />
          </div>
        )}
        <div className="flex-1">
          <h3
            className={cn('font-semibold text-lg', {
              'text-dark': variant !== 'danger',
              'text-red-800': variant === 'danger',
            })}
          >
            {title}
          </h3>
          <p
            className={cn('mt-1 text-sm', {
              'text-body': variant !== 'danger',
              'text-red-700': variant === 'danger',
            })}
          >
            {description}
          </p>
        </div>
        {/* Selection indicator */}
        <div
          className={cn(
            'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 transition-all',
            {
              'border-nav': !selected,
              'border-primary bg-primary': selected && variant === 'default',
              'border-pine bg-pine': selected && variant === 'highlight',
              'border-luminance bg-luminance': selected && variant === 'warning',
              'border-red-500 bg-red-500': selected && variant === 'danger',
            }
          )}
        >
          {selected && (
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
      </div>
    </button>
  )
}
