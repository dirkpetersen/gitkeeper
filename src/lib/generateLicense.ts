import type { LicenseType, LicenseOutput } from '@/types'
import { UNIVERSITY_CONFIG } from '@/config/constants'
import {
  generateProprietaryLicense,
  generateMITLicense,
  generateAGPLLicense,
  generateNonCommercialLicense,
} from './templates/proprietaryLicense'

export function generateLicense(
  type: LicenseType,
  options?: {
    projectName?: string
    contributors?: string[]
    year?: number
  }
): LicenseOutput {
  const year = options?.year || new Date().getFullYear()
  const projectName = options?.projectName
  const contributors = options?.contributors

  let text: string

  switch (type) {
    case 'MIT':
      text = generateMITLicense(year, contributors)
      break
    case 'AGPL':
      text = generateAGPLLicense(year, projectName)
      break
    case 'PROPRIETARY':
      text = generateProprietaryLicense(year, projectName)
      break
    case 'NONCOMMERCIAL':
      text = generateNonCommercialLicense(year, projectName)
      break
    default:
      throw new Error(`Unknown license type: ${type}`)
  }

  return {
    type,
    text,
    filename: 'LICENSE',
    copyrightYear: year,
    copyrightHolder: UNIVERSITY_CONFIG.copyrightHolder,
  }
}

export function generateCopyrightHeader(
  year: number,
  contributorName?: string
): string {
  return `// Copyright ${year} ${UNIVERSITY_CONFIG.copyrightHolder}
// Created by ${contributorName || 'University Contributor'}
`
}
