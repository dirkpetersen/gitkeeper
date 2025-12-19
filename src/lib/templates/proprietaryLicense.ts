import { UNIVERSITY_CONFIG } from '@/config/constants'

export function generateProprietaryLicense(year: number, projectName?: string): string {
  return `Copyright ${year} ${UNIVERSITY_CONFIG.copyrightHolder}. All Rights Reserved.

PROPRIETARY AND CONFIDENTIAL

This software and associated documentation files (the "Software") are the
proprietary property of ${UNIVERSITY_CONFIG.copyrightHolder}. The Software is provided
for inspection purposes only.

NO LICENSE IS GRANTED

No license, express or implied, by estoppel or otherwise, is granted to you
under any patents, copyrights, trademarks, trade secrets or other intellectual
property rights of ${UNIVERSITY_CONFIG.copyrightHolder}.

RESTRICTIONS

You may NOT:
- Use, copy, modify, or distribute the Software
- Create derivative works based on the Software
- Sublicense, sell, or transfer the Software
- Reverse engineer, decompile, or disassemble the Software

INSPECTION ONLY

Access to this repository is granted solely for the purpose of code inspection
and review. Any other use requires explicit written permission from
${UNIVERSITY_CONFIG.copyrightHolder}.

CONTACT

For licensing inquiries or permission requests, please contact:
${UNIVERSITY_CONFIG.ipOfficeName}
Email: ${UNIVERSITY_CONFIG.ipOfficeEmail}
${projectName ? `\nProject: ${projectName}` : ''}
`
}

export function generateMITLicense(year: number, contributors?: string[]): string {
  const holder = contributors?.length
    ? contributors.join(', ')
    : UNIVERSITY_CONFIG.copyrightHolder

  return `MIT License

Copyright (c) ${year} ${holder}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---
For questions about this project, contact:
${UNIVERSITY_CONFIG.ipOfficeName}
Email: ${UNIVERSITY_CONFIG.ipOfficeEmail}
`
}

export function generateAGPLLicense(year: number, projectName?: string): string {
  return `GNU AFFERO GENERAL PUBLIC LICENSE
Version 3, 19 November 2007

Copyright (c) ${year} ${UNIVERSITY_CONFIG.copyrightHolder}
${projectName ? `Project: ${projectName}` : ''}

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

ADDITIONAL TERMS

As a special exception, if you use this Software to provide a network service
(such as a SaaS product), you must make the complete source code of your
service available to users of that service under the terms of this license.

Commercial licensing options are available. For inquiries, contact:
${UNIVERSITY_CONFIG.ipOfficeName}
Email: ${UNIVERSITY_CONFIG.ipOfficeEmail}
`
}

export function generateNonCommercialLicense(year: number, projectName?: string): string {
  return `NON-COMMERCIAL / RESEARCH USE LICENSE

Copyright (c) ${year} ${UNIVERSITY_CONFIG.copyrightHolder}
${projectName ? `Project: ${projectName}` : ''}

GRANT OF LICENSE

Permission is hereby granted, free of charge, to any person or organization
obtaining a copy of this software and associated documentation files (the
"Software"), to use, copy, and modify the Software for non-commercial,
academic, and research purposes only, subject to the following conditions:

1. NON-COMMERCIAL USE ONLY
   The Software may not be used for commercial purposes. Commercial purposes
   include, but are not limited to:
   - Selling or licensing the Software for profit
   - Using the Software in a commercial product or service
   - Using the Software to provide services for which payment is received

2. ATTRIBUTION
   Any publication, presentation, or derivative work that uses this Software
   must include appropriate citation and acknowledgment of the original authors.

3. SHARE-ALIKE
   Derivative works must be distributed under the same or compatible license
   terms.

4. NO WARRANTY
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   IMPLIED.

COMMERCIAL LICENSING

For commercial use rights, please contact:
${UNIVERSITY_CONFIG.ipOfficeName}
Email: ${UNIVERSITY_CONFIG.ipOfficeEmail}
`
}
