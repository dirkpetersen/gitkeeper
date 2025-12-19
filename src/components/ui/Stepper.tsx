'use client'

import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

export interface Step {
  id: string
  title: string
  description?: string
  role?: string
}

export interface StepperProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <nav aria-label="Progress" className={cn('w-full', className)}>
      <ol className="flex items-center">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const isUpcoming = index > currentStep

          return (
            <li
              key={step.id}
              className={cn('relative flex-1', index !== steps.length - 1 && 'pr-8')}
            >
              <div className="flex items-center">
                {/* Step Circle */}
                <div
                  className={cn(
                    'relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300',
                    {
                      'bg-pine border-pine text-white': isCompleted,
                      'bg-primary border-primary text-white shadow-lg shadow-primary/30':
                        isCurrent,
                      'bg-white border-nav text-body': isUpcoming,
                    }
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-semibold">{index + 1}</span>
                  )}
                </div>

                {/* Connector Line */}
                {index !== steps.length - 1 && (
                  <div className="flex-1 ml-4">
                    <div
                      className={cn(
                        'h-1 rounded-full transition-all duration-300',
                        isCompleted ? 'bg-pine' : 'bg-nav'
                      )}
                    />
                  </div>
                )}
              </div>

              {/* Step Label */}
              <div className="mt-2">
                <span
                  className={cn('text-xs font-medium', {
                    'text-pine': isCompleted,
                    'text-primary': isCurrent,
                    'text-body': isUpcoming,
                  })}
                >
                  {step.title}
                </span>
                {step.role && (
                  <span className="ml-1 text-xs text-body opacity-60">
                    ({step.role})
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function VerticalStepper({ steps, currentStep, className }: StepperProps) {
  return (
    <nav aria-label="Progress" className={cn('w-full', className)}>
      <ol className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const isUpcoming = index > currentStep

          return (
            <li key={step.id} className="relative flex gap-4">
              {/* Connector Line */}
              {index !== steps.length - 1 && (
                <div
                  className={cn(
                    'absolute left-5 top-10 h-full w-0.5 -translate-x-1/2',
                    isCompleted ? 'bg-pine' : 'bg-nav'
                  )}
                />
              )}

              {/* Step Circle */}
              <div
                className={cn(
                  'relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300',
                  {
                    'bg-pine border-pine text-white': isCompleted,
                    'bg-primary border-primary text-white shadow-lg shadow-primary/30':
                      isCurrent,
                    'bg-white border-nav text-body': isUpcoming,
                  }
                )}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </div>

              {/* Step Content */}
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2">
                  <span
                    className={cn('font-medium', {
                      'text-pine': isCompleted,
                      'text-primary': isCurrent,
                      'text-dark': isUpcoming,
                    })}
                  >
                    {step.title}
                  </span>
                  {step.role && (
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-xs font-medium',
                        {
                          'bg-pine/10 text-pine': step.role === 'C',
                          'bg-stratosphere/10 text-stratosphere': step.role === 'L',
                          'bg-luminance/20 text-dark': step.role === 'C,L',
                        }
                      )}
                    >
                      {step.role}
                    </span>
                  )}
                </div>
                {step.description && (
                  <p className="mt-1 text-sm text-body">{step.description}</p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
