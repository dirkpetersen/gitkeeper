export const UNIVERSITY_CONFIG = {
  name: 'University',
  shortName: 'University',
  ipOfficeName: 'IP and Licensing Office',
  ipOfficeEmail: 'ip-office@university.edu',
  ipPortalUrl: 'https://ip-portal.university.edu',
  copyrightHolder: 'The University',
} as const

export const CONTACT_INFO = {
  ipOffice: {
    name: 'IP and Licensing Department',
    email: UNIVERSITY_CONFIG.ipOfficeEmail,
    description: 'For questions about IP disclosure, licensing, and public release approval',
  },
  cybersecurity: {
    name: 'Cybersecurity Office',
    email: 'security@university.edu',
    description: 'For questions about data classification and security reviews',
  },
} as const

export const DATA_CLASSIFICATION = {
  PUBLIC: {
    label: 'Public',
    description: 'Information intended for public release or that would not harm the university if disclosed',
    allowed: true,
  },
  CONFIDENTIAL: {
    label: 'Confidential',
    description: 'Information that requires protection due to legal, contractual, or ethical obligations',
    allowed: false,
  },
  RESTRICTED: {
    label: 'Restricted',
    description: 'Highly sensitive information requiring the highest level of protection',
    allowed: false,
  },
} as const

export const LICENSE_OPTIONS = {
  MIT: {
    name: 'MIT License',
    description: 'A permissive license that allows almost unlimited freedom. Good default for ~80% of projects.',
    spdx: 'MIT',
  },
  AGPL: {
    name: 'GNU Affero GPL v3',
    description: 'Copyleft license ensuring services built with this code remain open source. Encourages commercial users to negotiate separate licenses.',
    spdx: 'AGPL-3.0',
  },
  PROPRIETARY: {
    name: 'Proprietary / Inspection Only',
    description: 'For private repositories. Grants inspection rights only, no usage or modification permitted.',
    spdx: 'UNLICENSED',
  },
  NONCOMMERCIAL: {
    name: 'Non-Commercial / Research Only',
    description: 'Allows academic and research use while restricting commercial applications.',
    spdx: 'UNLICENSED',
  },
} as const
