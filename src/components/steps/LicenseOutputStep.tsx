'use client'

import { Button, Card, CardContent, Alert, AlertTitle, AlertDescription, CodeBlock } from '@/components/ui'
import { CheckCircle, RotateCcw, FileText, Copy, Download, ExternalLink, ArrowLeft } from 'lucide-react'
import { generateLicense } from '@/lib/generateLicense'
import type { LicenseType } from '@/types'
import { LICENSE_OPTIONS } from '@/config/constants'

interface LicenseOutputStepProps {
  licenseType: LicenseType
  projectName?: string
  contributors?: string[]
  isStudentPath?: boolean
  onRestart: () => void
  onBack?: () => void
}

export function LicenseOutputStep({
  licenseType,
  projectName,
  contributors,
  isStudentPath,
  onRestart,
  onBack,
}: LicenseOutputStepProps) {
  const license = generateLicense(licenseType, { projectName, contributors })
  const licenseInfo = LICENSE_OPTIONS[licenseType]

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-pine/10 mb-6">
          <CheckCircle className="h-10 w-10 text-pine" />
        </div>
        <h2 className="text-3xl font-bold text-dark mb-3">
          {isStudentPath ? "You're All Set!" : 'License Generated Successfully'}
        </h2>
        <p className="text-body">
          {licenseType === 'PROPRIETARY'
            ? 'Your proprietary license file is ready. Add it to your private repository.'
            : 'Your open-source license file is ready. Add it to your repository before making it public.'}
        </p>
      </div>

      <Alert variant="success" className="mb-6">
        <AlertTitle>Selected: {licenseInfo.name}</AlertTitle>
        <AlertDescription>{licenseInfo.description}</AlertDescription>
      </Alert>

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <span className="font-semibold text-dark">LICENSE</span>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-nav text-body">
              {licenseInfo.spdx}
            </span>
          </div>
          <CodeBlock code={license.text} filename="LICENSE" />
        </CardContent>
      </Card>

      <Card variant="outlined" className="mb-8">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-4">Next Steps</h3>
          <ol className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm font-medium flex items-center justify-center">
                1
              </span>
              <div>
                <p className="font-medium text-dark">Download the LICENSE file</p>
                <p className="text-sm text-body">
                  Click the download button above or copy the contents to your clipboard.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm font-medium flex items-center justify-center">
                2
              </span>
              <div>
                <p className="font-medium text-dark">Add it to your repository root</p>
                <p className="text-sm text-body">
                  Place the LICENSE file in the root directory of your repository (same level as
                  README.md).
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm font-medium flex items-center justify-center">
                3
              </span>
              <div>
                <p className="font-medium text-dark">Commit and push</p>
                <p className="text-sm text-body">
                  <code className="bg-off-white px-2 py-0.5 rounded text-sm">
                    git add LICENSE && git commit -m &quot;Add LICENSE file&quot; && git push
                  </code>
                </p>
              </div>
            </li>
            {licenseType !== 'PROPRIETARY' && (
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pine text-white text-sm font-medium flex items-center justify-center">
                  4
                </span>
                <div>
                  <p className="font-medium text-dark">Make your repository public</p>
                  <p className="text-sm text-body">
                    Go to your repository settings on GitHub and change the visibility to public.
                  </p>
                </div>
              </li>
            )}
          </ol>
        </CardContent>
      </Card>

      {licenseType !== 'PROPRIETARY' && (
        <Alert variant="info" className="mb-8">
          <AlertTitle>Best Practice: Add Copyright Headers</AlertTitle>
          <AlertDescription>
            Consider adding a copyright header to each source file:
            <pre className="mt-2 p-2 bg-white/50 rounded text-xs font-mono">
{`// Copyright ${new Date().getFullYear()} ${license.copyrightHolder}
// Created by [Your Name]`}
            </pre>
          </AlertDescription>
        </Alert>
      )}

      <div className="flex justify-center gap-4">
        {onBack && (
          <Button variant="ghost" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        )}
        <Button variant="outline" onClick={onRestart} className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Start Over
        </Button>
      </div>
    </div>
  )
}

interface ProprietaryLicenseOutputProps {
  onRestart: () => void
  onBack: () => void
}

export function ProprietaryLicenseOutput({ onRestart, onBack }: ProprietaryLicenseOutputProps) {
  const license = generateLicense('PROPRIETARY')

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 mb-6">
          <FileText className="h-10 w-10 text-primary" />
        </div>
        <h2 className="text-3xl font-bold text-dark mb-3">
          Proprietary License Generated
        </h2>
        <p className="text-body">
          Your repository will remain private with clear licensing terms that reserve all rights.
        </p>
      </div>

      <Alert variant="info" className="mb-6">
        <AlertTitle>Why This Matters</AlertTitle>
        <AlertDescription>
          Even private repositories should have a LICENSE file. This removes ambiguity for anyone who gains access and clearly states the code is proprietary.
        </AlertDescription>
      </Alert>

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <span className="font-semibold text-dark">LICENSE</span>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-nav text-body">
              Proprietary
            </span>
          </div>
          <CodeBlock code={license.text} filename="LICENSE" />
        </CardContent>
      </Card>

      <Card variant="outlined" className="mb-8">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-4">What&apos;s Next?</h3>
          <ul className="space-y-3 text-body">
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-pine flex-shrink-0 mt-0.5" />
              <span>Add this LICENSE file to your private repository</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-pine flex-shrink-0 mt-0.5" />
              <span>When you&apos;re ready to go public, return here to complete the 5-step release process</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-pine flex-shrink-0 mt-0.5" />
              <span>The proprietary license can be replaced with an open-source license after approval</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <div className="flex justify-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button variant="outline" onClick={onRestart} className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Start Over
        </Button>
      </div>
    </div>
  )
}
