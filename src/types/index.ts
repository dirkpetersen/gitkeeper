export type UserRole = 'employee' | 'student'

export type DataClassification = 'public' | 'confidential' | 'restricted'

export type ProjectIntent = 'keep_private' | 'make_public'

export type LicenseType = 'MIT' | 'AGPL' | 'PROPRIETARY' | 'NONCOMMERCIAL'

export interface ProjectInfo {
  name: string
  description?: string
  contributors: string[]
  fundingSources?: string[]
  hasThirdPartyCode: boolean
  hasConfidentialData: boolean
  hasPII: boolean
  dataClassification: DataClassification
}

export interface LicenseOutput {
  type: LicenseType
  text: string
  filename: string
  copyrightYear: number
  copyrightHolder: string
}

export type WizardStep =
  | 'welcome'
  | 'role_selection'
  | 'data_classification'
  | 'intent_check'
  | 'hard_stop'
  | 'step1_consult'
  | 'step2_disclosure'
  | 'step3_review'
  | 'step4_approval'
  | 'step5_release'
  | 'license_selection'
  | 'license_output'
  | 'student_ownership'
  | 'student_career'
  | 'student_complete'

export interface StepInfo {
  id: WizardStep
  title: string
  description: string
  role?: 'C' | 'L' | 'C,L'
}
