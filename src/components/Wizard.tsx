'use client'

import { useMachine } from '@xstate/react'
import { policyMachine } from '@/machines/policyMachine'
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

export function Wizard() {
  const [state, send] = useMachine(policyMachine)

  const currentState = state.value as string
  const context = state.context

  // Determine which stepper to show based on user role
  const showStepper =
    context.userRole !== null &&
    currentState !== 'welcome' &&
    currentState !== 'role_selection' &&
    currentState !== 'hard_stop'

  const isEmployeePath = context.userRole === 'employee'
  const isStudentPath = context.userRole === 'student' && context.studentUnderstandsOwnership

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
          {currentState !== 'welcome' && (
            <button
              onClick={() => send({ type: 'RESTART' })}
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
                currentStep={getEmployeeStepIndex(currentState)}
              />
            )}
            {isStudentPath && (
              <Stepper
                steps={STUDENT_STEPS}
                currentStep={getStudentStepIndex(currentState)}
              />
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Welcome */}
          {currentState === 'welcome' && (
            <WelcomeStep onStart={() => send({ type: 'START' })} />
          )}

          {/* Role Selection */}
          {currentState === 'role_selection' && (
            <RoleSelectionStep
              onSelectEmployee={() => send({ type: 'SELECT_EMPLOYEE' })}
              onSelectStudent={() => send({ type: 'SELECT_STUDENT' })}
              onSelectUnsure={() => send({ type: 'SELECT_UNSURE' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* Contact Help */}
          {currentState === 'contact_help' && (
            <ContactStep
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* Data Classification */}
          {currentState === 'data_classification' && (
            <DataClassificationStep
              onSelectPublic={() => send({ type: 'DATA_PUBLIC' })}
              onSelectConfidential={() => send({ type: 'DATA_CONFIDENTIAL' })}
              onSelectRestricted={() => send({ type: 'DATA_RESTRICTED' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* Hard Stop - Data Classification */}
          {currentState === 'hard_stop' && (
            <HardStopStep
              reason={context.dataClassification === 'restricted' ? 'restricted' : 'confidential'}
              onBack={() => send({ type: 'BACK' })}
              onRestart={() => send({ type: 'RESTART' })}
            />
          )}

          {/* Hard Stop - Security */}
          {currentState === 'hard_stop_security' && (
            <HardStopStep
              reason="security"
              onBack={() => send({ type: 'BACK' })}
              onRestart={() => send({ type: 'RESTART' })}
            />
          )}

          {/* Intent Check */}
          {currentState === 'intent_check' && (
            <IntentCheckStep
              onSelectPrivate={() => send({ type: 'INTENT_PRIVATE' })}
              onSelectPublic={() => send({ type: 'INTENT_PUBLIC' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* 5-Step Process */}
          {currentState === 'step1_consult' && (
            <Step1Consult
              onComplete={() => send({ type: 'COMPLETE_CONSULTATION' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {currentState === 'step2_disclosure' && (
            <Step2Disclosure
              onComplete={() => send({ type: 'COMPLETE_DISCLOSURE' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {currentState === 'step3_review' && (
            <Step3Review
              onSecurityClear={() => send({ type: 'SECURITY_CLEAR' })}
              onSecurityFailed={() => send({ type: 'SECURITY_FAILED' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {currentState === 'step4_approval' && (
            <Step4Approval
              onComplete={() => send({ type: 'RECEIVE_APPROVAL' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {currentState === 'step5_release' && (
            <Step5Release
              onSelectLicense={(license) => send({ type: 'SELECT_LICENSE', license })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* License Selection - Public */}
          {currentState === 'license_selection_public' && (
            <LicenseOutputStep
              licenseType={context.selectedLicense || 'MIT'}
              onRestart={() => send({ type: 'RESTART' })}
            />
          )}

          {/* License Selection - Proprietary */}
          {currentState === 'license_selection_proprietary' && (
            <ProprietaryLicenseOutput
              onRestart={() => send({ type: 'RESTART' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {/* License Output */}
          {currentState === 'license_output' && (
            <LicenseOutputStep
              licenseType={context.selectedLicense || 'MIT'}
              onRestart={() => send({ type: 'RESTART' })}
            />
          )}

          {/* Student Path */}
          {currentState === 'student_ownership' && (
            <StudentOwnershipStep
              onOwnsIP={() => send({ type: 'STUDENT_OWNS_IP' })}
              onUniversityIP={() => send({ type: 'STUDENT_UNIVERSITY_IP' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {currentState === 'student_career' && (
            <StudentCareerStep
              onContinue={() => send({ type: 'STUDENT_CONTINUE' })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {currentState === 'student_license_choice' && (
            <StudentLicenseStep
              onSelectLicense={(license) => send({ type: 'SELECT_LICENSE', license })}
              onBack={() => send({ type: 'BACK' })}
            />
          )}

          {currentState === 'student_complete' && (
            <LicenseOutputStep
              licenseType={context.selectedLicense || 'MIT'}
              isStudentPath={true}
              onRestart={() => send({ type: 'RESTART' })}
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
        </div>
      </footer>
    </div>
  )
}
