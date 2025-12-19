# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

GitKeeper is an interactive decision support tool that guides university users through IP evaluation, export controls, data classification, and GitHub policies. It transforms a compliance guidance document into a click-through wizard.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **State Machine:** XState v5 - manages decision tree logic independently from UI
- **Styling:** Tailwind CSS with custom components
- **Icons:** Lucide React
- **Deployment:** Static export (`next build` outputs to `/out`)

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server at http://localhost:3000
npm run build        # Build for production (static export)
npm run lint         # Run ESLint
```

Requires Node.js 18+.

## Architecture

The core design principle is **separation of policy logic from UI**. Policy changes should only require editing the XState machine, not React components.

```
/src
  /app                 # Next.js App Router pages
    layout.tsx         # Root layout with metadata
    page.tsx           # Main page (renders Wizard)
    globals.css        # Global styles and Tailwind
  /components
    Wizard.tsx         # Main wizard orchestrator - connects state machine to UI
    /ui                # Reusable UI components (Button, Card, Alert, etc.)
    /steps             # Step-specific components for each wizard state
  /machines
    policyMachine.ts   # XState v5 machine - THE DECISION ENGINE
  /lib
    utils.ts           # Utility functions (cn for classnames)
    generateLicense.ts # License generation logic
    /templates         # License text templates (MIT, AGPL, Proprietary, etc.)
  /config
    constants.ts       # University config, contact info, license options
  /types
    index.ts           # TypeScript type definitions
```

### State Machine Workflow

The `policyMachine.ts` defines two user paths:

1. **IP Steward Path** (employees/researchers):
   - `welcome` → `role_selection` → `data_classification`
   - If confidential/restricted → `hard_stop`
   - If public → `intent_check`
   - If private intent → `license_selection_proprietary` → output
   - If public intent → 5-step process:
     - `step1_consult` → `step2_disclosure` → `step3_review` → `step4_approval` → `step5_release`
   - Security failure → `hard_stop_security`

2. **Student Path** (personal projects):
   - `welcome` → `role_selection` → `student_ownership`
   - If university IP → redirects to IP Steward path
   - If owns IP → `student_career` → `student_license_choice` → `student_complete`

### Key Components

- **Wizard.tsx**: Renders the correct step component based on `state.value` from XState
- **policyMachine.ts**: Contains all state transitions, actions, and guards
- **Step components**: Each step (Welcome, DataClassification, etc.) handles its own UI and callbacks

## Key Customization Points

- **Policy logic:** `src/machines/policyMachine.ts` - edit states, events, and guards
- **License templates:** `src/lib/templates/proprietaryLicense.ts`
- **University branding:** `src/config/constants.ts` - change `UNIVERSITY_CONFIG` and `CONTACT_INFO`
- **Colors:** `tailwind.config.ts` - uses anonymized brand colors

## Compliance Notes

- Uses "IP Steward" terminology instead of "IP Owner" for employee flows
- Generates mandatory license text even for private repos
- Confidential/restricted data results in HARD_STOP - cannot proceed
- Student path emphasizes career benefits of public GitHub contributions
