'use client'

import { useEffect } from 'react'
import type { PolicyContext } from '@/machines/policyMachine'

const STORAGE_KEY = 'gitkeeper-wizard-state'

interface PersistedState {
  currentState: string
  context: PolicyContext
  timestamp: number
}

// Save state to localStorage
export function saveWizardState(currentState: string, context: PolicyContext): void {
  if (typeof window === 'undefined') return

  const data: PersistedState = {
    currentState,
    context,
    timestamp: Date.now(),
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    // localStorage might be full or disabled
    console.warn('Failed to save wizard state:', e)
  }
}

// Load state from localStorage
export function loadWizardState(): PersistedState | null {
  if (typeof window === 'undefined') return null

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null

    const data: PersistedState = JSON.parse(stored)

    // Expire after 30 days
    const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000
    if (Date.now() - data.timestamp > THIRTY_DAYS) {
      clearWizardState()
      return null
    }

    return data
  } catch (e) {
    console.warn('Failed to load wizard state:', e)
    return null
  }
}

// Clear saved state
export function clearWizardState(): void {
  if (typeof window === 'undefined') return

  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (e) {
    console.warn('Failed to clear wizard state:', e)
  }
}
