'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import {
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  XOctagon,
} from 'lucide-react'

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'danger' | 'stop'
}

const icons = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  danger: AlertCircle,
  stop: XOctagon,
}

const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = 'info', children, ...props }, ref) => {
    const Icon = icons[variant]

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          'flex gap-4 rounded-xl p-4 border-l-4',
          {
            'bg-moondust/30 border-stratosphere text-stratosphere':
              variant === 'info',
            'bg-moss/30 border-pine text-pine': variant === 'success',
            'bg-candela/30 border-luminance text-dark': variant === 'warning',
            'bg-primary-50 border-primary text-primary-700': variant === 'danger',
            'bg-red-50 border-red-600 text-red-800': variant === 'stop',
          },
          className
        )}
        {...props}
      >
        <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
        <div className="flex-1">{children}</div>
      </div>
    )
  }
)

Alert.displayName = 'Alert'

const AlertTitle = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h4
      ref={ref}
      className={cn('font-semibold mb-1', className)}
      {...props}
    />
  )
)
AlertTitle.displayName = 'AlertTitle'

const AlertDescription = forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm opacity-90', className)}
      {...props}
    />
  )
)
AlertDescription.displayName = 'AlertDescription'

export { Alert, AlertTitle, AlertDescription }
