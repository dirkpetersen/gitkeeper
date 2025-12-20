import { setup, assign } from 'xstate'

export interface PolicyContext {
  userRole: 'employee' | 'student' | null
  dataClassification: 'public' | 'confidential' | 'restricted' | null
  projectIntent: 'keep_private' | 'make_public' | null
  hasConsulted: boolean
  hasDisclosed: boolean
  hasSecurityReview: boolean
  hasApproval: boolean
  selectedLicense: 'MIT' | 'AGPL' | 'PROPRIETARY' | 'NONCOMMERCIAL' | null
  projectName: string
  contributors: string[]
  hasPII: boolean
  hasRestrictedData: boolean
  studentUnderstandsOwnership: boolean
}

export type PolicyEvent =
  | { type: 'START' }
  | { type: 'SELECT_EMPLOYEE' }
  | { type: 'SELECT_STUDENT' }
  | { type: 'SELECT_UNSURE' }
  | { type: 'DATA_PUBLIC' }
  | { type: 'DATA_CONFIDENTIAL' }
  | { type: 'DATA_RESTRICTED' }
  | { type: 'INTENT_PRIVATE' }
  | { type: 'INTENT_PUBLIC' }
  | { type: 'COMPLETE_CONSULTATION' }
  | { type: 'COMPLETE_DISCLOSURE' }
  | { type: 'SECURITY_CLEAR' }
  | { type: 'SECURITY_FAILED' }
  | { type: 'RECEIVE_APPROVAL' }
  | { type: 'SELECT_LICENSE'; license: 'MIT' | 'AGPL' | 'PROPRIETARY' | 'NONCOMMERCIAL' }
  | { type: 'CONFIRM_LICENSE' }
  | { type: 'STUDENT_OWNS_IP' }
  | { type: 'STUDENT_UNIVERSITY_IP' }
  | { type: 'STUDENT_CONTINUE' }
  | { type: 'BACK' }
  | { type: 'RESTART' }
  | { type: 'SET_PROJECT_NAME'; name: string }
  | { type: 'SET_CONTRIBUTORS'; contributors: string[] }
  | { type: 'SET_PII'; hasPII: boolean }
  | { type: 'SET_RESTRICTED_DATA'; hasRestrictedData: boolean }

export const initialContext: PolicyContext = {
  userRole: null,
  dataClassification: null,
  projectIntent: null,
  hasConsulted: false,
  hasDisclosed: false,
  hasSecurityReview: false,
  hasApproval: false,
  selectedLicense: null,
  projectName: '',
  contributors: [],
  hasPII: false,
  hasRestrictedData: false,
  studentUnderstandsOwnership: false,
}

export const policyMachine = setup({
  types: {
    context: {} as PolicyContext,
    events: {} as PolicyEvent,
  },
  actions: {
    setEmployee: assign({ userRole: 'employee' as const }),
    setStudent: assign({ userRole: 'student' as const }),
    setDataPublic: assign({ dataClassification: 'public' as const }),
    setDataConfidential: assign({ dataClassification: 'confidential' as const }),
    setDataRestricted: assign({ dataClassification: 'restricted' as const }),
    setIntentPrivate: assign({ projectIntent: 'keep_private' as const }),
    setIntentPublic: assign({ projectIntent: 'make_public' as const }),
    markConsulted: assign({ hasConsulted: true }),
    markDisclosed: assign({ hasDisclosed: true }),
    markSecurityReview: assign({ hasSecurityReview: true }),
    markApproval: assign({ hasApproval: true }),
    setLicense: assign({
      selectedLicense: ({ event }) => {
        if (event.type === 'SELECT_LICENSE') {
          return event.license
        }
        return null
      },
    }),
    setProprietaryLicense: assign({ selectedLicense: 'PROPRIETARY' as const }),
    markStudentOwnership: assign({ studentUnderstandsOwnership: true }),
    resetContext: assign(initialContext),
    setProjectName: assign({
      projectName: ({ event }) => {
        if (event.type === 'SET_PROJECT_NAME') {
          return event.name
        }
        return ''
      },
    }),
    setContributors: assign({
      contributors: ({ event }) => {
        if (event.type === 'SET_CONTRIBUTORS') {
          return event.contributors
        }
        return []
      },
    }),
    setPII: assign({
      hasPII: ({ event }) => {
        if (event.type === 'SET_PII') {
          return event.hasPII
        }
        return false
      },
    }),
    setRestrictedData: assign({
      hasRestrictedData: ({ event }) => {
        if (event.type === 'SET_RESTRICTED_DATA') {
          return event.hasRestrictedData
        }
        return false
      },
    }),
  },
  guards: {
    hasPublicData: ({ context }) => context.dataClassification === 'public',
    hasConfidentialData: ({ context }) =>
      context.dataClassification === 'confidential' || context.dataClassification === 'restricted',
    wantsPrivate: ({ context }) => context.projectIntent === 'keep_private',
    wantsPublic: ({ context }) => context.projectIntent === 'make_public',
    hasPIIOrRestricted: ({ context }) => context.hasPII || context.hasRestrictedData,
  },
}).createMachine({
  id: 'policyMachine',
  initial: 'welcome',
  context: initialContext,
  on: {
    RESTART: {
      target: '.welcome',
      actions: 'resetContext',
    },
  },
  states: {
    welcome: {
      on: {
        START: 'role_selection',
      },
    },
    role_selection: {
      on: {
        SELECT_EMPLOYEE: {
          target: 'data_classification',
          actions: 'setEmployee',
        },
        SELECT_STUDENT: {
          target: 'student_ownership',
          actions: 'setStudent',
        },
        SELECT_UNSURE: 'contact_help',
        BACK: 'welcome',
      },
    },
    contact_help: {
      on: {
        BACK: 'role_selection',
      },
    },
    // Employee/IP Steward Path
    data_classification: {
      on: {
        DATA_PUBLIC: {
          target: 'intent_check',
          actions: 'setDataPublic',
        },
        DATA_CONFIDENTIAL: {
          target: 'hard_stop',
          actions: 'setDataConfidential',
        },
        DATA_RESTRICTED: {
          target: 'hard_stop',
          actions: 'setDataRestricted',
        },
        BACK: 'role_selection',
      },
    },
    hard_stop: {
      on: {
        RESTART: {
          target: 'welcome',
          actions: 'resetContext',
        },
        BACK: 'data_classification',
      },
    },
    intent_check: {
      on: {
        INTENT_PRIVATE: {
          target: 'license_selection_proprietary',
          actions: ['setIntentPrivate', 'setProprietaryLicense'],
        },
        INTENT_PUBLIC: {
          target: 'step1_consult',
          actions: 'setIntentPublic',
        },
        BACK: 'data_classification',
      },
    },
    // 5-Step Public Release Process
    step1_consult: {
      on: {
        COMPLETE_CONSULTATION: {
          target: 'step2_disclosure',
          actions: 'markConsulted',
        },
        BACK: 'intent_check',
      },
    },
    step2_disclosure: {
      on: {
        COMPLETE_DISCLOSURE: {
          target: 'step3_review',
          actions: 'markDisclosed',
        },
        BACK: 'step1_consult',
      },
    },
    step3_review: {
      on: {
        SECURITY_CLEAR: {
          target: 'step4_approval',
          actions: 'markSecurityReview',
        },
        SECURITY_FAILED: {
          target: 'hard_stop_security',
        },
        BACK: 'step2_disclosure',
      },
    },
    hard_stop_security: {
      on: {
        RESTART: {
          target: 'welcome',
          actions: 'resetContext',
        },
        BACK: 'step3_review',
      },
    },
    step4_approval: {
      on: {
        RECEIVE_APPROVAL: {
          target: 'step5_release',
          actions: 'markApproval',
        },
        BACK: 'step3_review',
      },
    },
    step5_release: {
      on: {
        SELECT_LICENSE: {
          target: 'license_selection_public',
          actions: 'setLicense',
        },
        BACK: 'step4_approval',
      },
    },
    license_selection_public: {
      on: {
        SELECT_LICENSE: {
          actions: 'setLicense',
        },
        CONFIRM_LICENSE: 'license_output',
        BACK: 'step5_release',
      },
    },
    license_selection_proprietary: {
      on: {
        CONFIRM_LICENSE: 'license_output',
        BACK: 'intent_check',
      },
    },
    license_output: {
      on: {
        RESTART: {
          target: 'welcome',
          actions: 'resetContext',
        },
        BACK: 'license_selection_public',
      },
    },
    // Student Path
    student_ownership: {
      on: {
        STUDENT_OWNS_IP: {
          target: 'student_career',
          actions: 'markStudentOwnership',
        },
        STUDENT_UNIVERSITY_IP: {
          target: 'data_classification',
          actions: 'setEmployee', // Student becomes IP Steward
        },
        BACK: 'role_selection',
      },
    },
    student_career: {
      on: {
        STUDENT_CONTINUE: 'student_license_choice',
        BACK: 'student_ownership',
      },
    },
    student_license_choice: {
      on: {
        SELECT_LICENSE: {
          target: 'student_complete',
          actions: 'setLicense',
        },
        BACK: 'student_career',
      },
    },
    student_complete: {
      on: {
        RESTART: {
          target: 'welcome',
          actions: 'resetContext',
        },
        BACK: 'student_license_choice',
      },
    },
  },
})

export type PolicyMachine = typeof policyMachine
