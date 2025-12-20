'use client'

import { useEffect, useState } from 'react'
import { useMachine } from '@xstate/react'
import { policyMachine, initialContext } from '@/machines/policyMachine'
import type { PolicyContext } from '@/machines/policyMachine'
import {
  WelcomeStep,
  RoleSelectionStep,
  ContactStep,
  DataClassificationStep,
  HardStopStep,
  IntentCheckStep,
  Step1Consult,
  Step2Disclosure,
  Step3Review,
  Step4Approval,
  Step5Release,
  StudentOwnershipStep,
  StudentCareerStep,
  StudentLicenseStep,
  LicenseOutputStep,
  ProprietaryLicenseOutput,
} from '@/components/steps'
import { Stepper } from '@/components/ui'
import {
  saveWizardState,
  loadWizardState,
  clearWizardState,
} from '@/lib/usePersistedState'

const EMPLOYEE_STEPS = [
  { id: 'data', title: 'Data Check' },
  { id: 'intent', title: 'Intent' },
  { id: 'process', title: 'Release Process' },
  { id: 'license', title: 'License' },
]

const STUDENT_STEPS = [
  { id: 'ownership', title: 'Ownership' },
  { id: 'career', title: 'Career' },
  { id: 'license', title: 'License' },
]

function getEmployeeStepIndex(state: string): number {
  if (state === 'data_classification') return 0
  if (state === 'intent_check') return 1
  if (
    state.startsWith('step') ||
    state === 'hard_stop_security'
  )
    return 2
  if (
    state === 'license_selection_public' ||
    state === 'license_selection_proprietary' ||
    state === 'license_output'
  )
    return 3
  return 0
}

function getStudentStepIndex(state: string): number {
  if (state === 'student_ownership') return 0
  if (state === 'student_career') return 1
  if (state === 'student_license_choice' || state === 'student_complete') return 2
  return 0
}

// Valid states that can be restored
const VALID_STATES = [
  'welcome',
  'role_selection',
  'contact_help',
  'data_classification',
  'hard_stop',
  'intent_check',
  'step1_consult',
  'step2_disclosure',
  'step3_review',
  'hard_stop_security',
  'step4_approval',
  'step5_release',
  'license_selection_public',
  'license_selection_proprietary',
  'license_output',
  'student_ownership',
  'student_career',
  'student_license_choice',
  'student_complete',
]

export function Wizard() {
  const [state, send] = useMachine(policyMachine)
  const [isRestoring, setIsRestoring] = useState(true)
  const [restoredState, setRestoredState] = useState<string | null>(null)
  const [restoredContext, setRestoredContext] = useState<PolicyContext | null>(null)

  // Load saved state on mount
  useEffect(() => {
    const saved = loadWizardState()
    if (saved && VALID_STATES.includes(saved.currentState)) {
      setRestoredState(saved.currentState)
      setRestoredContext(saved.context)
    }
    setIsRestoring(false)
  }, [])

  // Get the effective current state and context
  // Use restored state if available and machine is still at welcome
  const effectiveState = (restoredState && state.value === 'welcome') ? restoredState : state.value as string
  const effectiveContext = (restoredContext && state.value === 'welcome') ? restoredContext : state.context

  // Save state whenever it changes (but not for welcome or final states)
  useEffect(() => {
    if (isRestoring) return

    const currentState = state.value as string

    // Don't save welcome state or completed states
    if (currentState === 'welcome') {
      clearWizardState()
      return
    }

    // Save the current state
    saveWizardState(currentState, state.context)
  }, [state.value, state.context, isRestoring])

  // Handle restart - clear saved state
  const handleRestart = () => {
    clearWizardState()
    setRestoredState(null)
    setRestoredContext(null)
    send({ type: 'RESTART' })
  }

  // Determine which stepper to show based on user role
  const showStepper =
    effectiveContext.userRole !== null &&
    effectiveState !== 'welcome' &&
    effectiveState !== 'role_selection' &&
    effectiveState !== 'hard_stop'

  const isEmployeePath = effectiveContext.userRole === 'employee'
  const isStudentPath = effectiveContext.userRole === 'student' && effectiveContext.studentUnderstandsOwnership

  // Show loading state while restoring
  if (isRestoring) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-off-white to-white flex items-center justify-center">
        <div className="text-body">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-off-white to-white">
      {/* Header */}
      <header className="bg-dark text-white py-4 px-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold">GitKeeper</h1>
              <p className="text-xs text-white/70">IP & GitHub Guidance Wizard</p>
            </div>
          </div>
          {effectiveState !== 'welcome' && (
            <button
              onClick={handleRestart}
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              Start Over
            </button>
          )}
        </div>
      </header>

      {/* Progress Stepper */}
      {showStepper && (
        <div className="bg-white border-b border-nav py-6 px-6">
          <div className="max-w-4xl mx-auto">
            {isEmployeePath && !isStudentPath && (
              <Stepper
                steps={EMPLOYEE_STEPS}
                currentStep={getEmployeeStepIndex(effectiveState)}
              />
            )}
            {isStudentPath && (
              <Stepper
                steps={STUDENT_STEPS}
                currentStep={getStudentStepIndex(effectiveState)}
              />
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Welcome */}
          {effectiveState === 'welcome' && (
            <WelcomeStep onStart={() => {
              setRestoredState(null)
              setRestoredContext(null)
              send({ type: 'START' })
            }} />
          )}

          {/* Role Selection */}
          {effectiveState === 'role_selection' && (
            <RoleSelectionStep
              onSelectEmployee={() => {
                setRestoredState(null)
                setRestoredContext(null)
                send({ type: 'SELECT_EMPLOYEE' })
              }}
              onSelectStudent={() => {
                setRestoredState(null)
                setRestoredContext(null)
                send({ type: 'SELECT_STUDENT' })
              }}
              onSelectUnsure={() => {
                setRestoredState(null)
                setRestoredContext(null)
                send({ type: 'SELECT_UNSURE' })
              }}
              onBack={() => {
                setRestoredState(null)
                setRestoredContext(null)
                send({ type: 'BACK' })
              }}
            />
          )}

          {/* Contact Help */}
          {effectiveState === 'contact_help' && (
            <ContactStep
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* Data Classification */}
          {effectiveState === 'data_classification' && (
            <DataClassificationStep
              onSelectPublic={() => send({ type: 'DATA_PUBLIC' })}
              onSelectConfidential={() => send({ type: 'DATA_CONFIDENTIAL' })}
              onSelectRestricted={() => send({ type: 'DATA_RESTRICTED' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* Hard Stop - Data Classification */}
          {effectiveState === 'hard_stop' && (
            <HardStopStep
              reason={effectiveContext.dataClassification === 'restricted' ? 'restricted' : 'confidential'}
              onBack={() => send({ type: 'BACK' })}
              onRestart={handleRestart}
            />
          )}

          {/* Hard Stop - Security */}
          {effectiveState === 'hard_stop_security' && (
            <HardStopStep
              reason="security"
              onBack={() => send({ type: 'BACK' })}
              onRestart={handleRestart}
            />
          )}

          {/* Intent Check */}
          {effectiveState === 'intent_check' && (
            <IntentCheckStep
              onSelectPrivate={() => send({ type: 'INTENT_PRIVATE' })}
              onSelectPublic={() => send({ type: 'INTENT_PUBLIC' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* 5-Step Process */}
          {effectiveState === 'step1_consult' && (
            <Step1Consult
              onComplete={() => send({ type: 'COMPLETE_CONSULTATION' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {effectiveState === 'step2_disclosure' && (
            <Step2Disclosure
              onComplete={() => send({ type: 'COMPLETE_DISCLOSURE' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {effectiveState === 'step3_review' && (
            <Step3Review
              onSecurityClear={() => send({ type: 'SECURITY_CLEAR' })}
              onSecurityFailed={() => send({ type: 'SECURITY_FAILED' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {effectiveState === 'step4_approval' && (
            <Step4Approval
              onComplete={() => send({ type: 'RECEIVE_APPROVAL' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {effectiveState === 'step5_release' && (
            <Step5Release
              onSelectLicense={(license) => send({ type: 'SELECT_LICENSE', license })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* License Selection - Public */}
          {effectiveState === 'license_selection_public' && (
            <LicenseOutputStep
              licenseType={effectiveContext.selectedLicense || 'MIT'}
              onRestart={handleRestart}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* License Selection - Proprietary */}
          {effectiveState === 'license_selection_proprietary' && (
            <ProprietaryLicenseOutput
              onRestart={handleRestart}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* License Output */}
          {effectiveState === 'license_output' && (
            <LicenseOutputStep
              licenseType={effectiveContext.selectedLicense || 'MIT'}
              onRestart={handleRestart}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* Student Path */}
          {effectiveState === 'student_ownership' && (
            <StudentOwnershipStep
              onOwnsIP={() => send({ type: 'STUDENT_OWNS_IP' })}
              onUniversityIP={() => send({ type: 'STUDENT_UNIVERSITY_IP' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {effectiveState === 'student_career' && (
            <StudentCareerStep
              onContinue={() => send({ type: 'STUDENT_CONTINUE' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {effectiveState === 'student_license_choice' && (
            <StudentLicenseStep
              onSelectLicense={(license) => send({ type: 'SELECT_LICENSE', license })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {effectiveState === 'student_complete' && (
            <LicenseOutputStep
              licenseType={effectiveContext.selectedLicense || 'MIT'}
              isStudentPath={true}
              onRestart={handleRestart}
              onBack={() => send({ type: 'BACK' })}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white/70 py-6 px-6 mt-auto">
        <div className="max-w-6xl mx-auto text-center text-sm">
          <p>
            GitKeeper helps you navigate IP evaluation and GitHub policies.
          </p>
          <p className="mt-1">
            For questions, contact your IP and Licensing Department.
          </p>
          <p className="mt-1">
            Please suggest improvements and report issues{' '}
            <a
              href="https://github.com/dirkpetersen/gitkeeper/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:underline"
            >
              here
            </a>.
          </p>
        </div>
      </footer>
    </div>
  )
}
