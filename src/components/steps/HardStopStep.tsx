'use client'

import { Button, Card, CardContent, Alert, AlertTitle, AlertDescription } from '@/components/ui'
import { XOctagon, ArrowLeft, RotateCcw, Mail, ExternalLink } from 'lucide-react'
import { CONTACT_INFO } from '@/config/constants'

interface HardStopStepProps {
  reason: 'confidential' | 'restricted' | 'security'
  onBack: () => void
  onRestart: () => void
}

export function HardStopStep({ reason, onBack, onRestart }: HardStopStepProps) {
  const titles = {
    confidential: 'Confidential Data Cannot Be Stored on GitHub',
    restricted: 'Restricted Data Cannot Be Stored on GitHub',
    security: 'Security Review Failed',
  }

  const descriptions = {
    confidential:
      'Your project contains confidential data that cannot be stored on GitHub, even in private repositories. There is no formal confidentiality agreement between your institution and GitHub that meets requirements for this data classification level.',
    restricted:
      'Your project contains restricted data (such as PII, HIPAA-protected, or export-controlled information) that is strictly prohibited from being stored on GitHub under any circumstances.',
    security:
      'The cybersecurity review has identified issues that prevent this repository from being made public. You may need to remove sensitive data or address security concerns before proceeding.',
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-red-100 mb-6">
          <XOctagon className="h-10 w-10 text-red-600" />
        </div>
        <h2 className="text-3xl font-bold text-red-800 mb-3">{titles[reason]}</h2>
        <p className="text-body">{descriptions[reason]}</p>
      </div>

      <Alert variant="stop" className="mb-6">
        <AlertTitle>What This Means</AlertTitle>
        <AlertDescription>
          You cannot proceed with using GitHub for this project in its current
          form. Please consider the alternatives below or contact the appropriate
          office for guidance.
        </AlertDescription>
      </Alert>

      <Card className="mb-8">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-4">Recommended Actions</h3>
          <ul className="space-y-3 text-body">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary text-sm font-medium flex items-center justify-center">
                1
              </span>
              <span>
                <strong>Separate code from data.</strong> Store your code on
                GitHub and keep sensitive data in a secure, compliant repository
                (e.g., institutional data storage, Zenodo, or Dryad).
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary text-sm font-medium flex items-center justify-center">
                2
              </span>
              <span>
                <strong>Remove sensitive data.</strong> Review your repository and
                remove any confidential or restricted information before
                reconsidering GitHub.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary text-sm font-medium flex items-center justify-center">
                3
              </span>
              <span>
                <strong>Use institutional alternatives.</strong> Contact your IT
                department about internal Git hosting options for sensitive
                projects.
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card variant="outlined" className="mb-8">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-4">Need Help?</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-dark">
                  {CONTACT_INFO.ipOffice.name}
                </p>
                <a
                  href={`mailto:${CONTACT_INFO.ipOffice.email}`}
                  className="text-primary hover:underline text-sm"
                >
                  {CONTACT_INFO.ipOffice.email}
                </a>
                <p className="text-sm text-body mt-1">
                  {CONTACT_INFO.ipOffice.description}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-stratosphere mt-0.5" />
              <div>
                <p className="font-medium text-dark">
                  {CONTACT_INFO.cybersecurity.name}
                </p>
                <a
                  href={`mailto:${CONTACT_INFO.cybersecurity.email}`}
                  className="text-stratosphere hover:underline text-sm"
                >
                  {CONTACT_INFO.cybersecurity.email}
                </a>
                <p className="text-sm text-body mt-1">
                  {CONTACT_INFO.cybersecurity.description}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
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
