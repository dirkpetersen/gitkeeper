'use client'

import { Button, ChoiceCard, Alert, AlertTitle, AlertDescription } from '@/components/ui'
import { Globe, Lock, ShieldAlert, ArrowLeft, ExternalLink } from 'lucide-react'

interface DataClassificationStepProps {
  onSelectPublic: () => void
  onSelectConfidential: () => void
  onSelectRestricted: () => void
  onBack: () => void
}

export function DataClassificationStep({
  onSelectPublic,
  onSelectConfidential,
  onSelectRestricted,
  onBack,
}: DataClassificationStepProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-dark mb-3">
          What is the data classification of your project?
        </h2>
        <p className="text-body">
          GitHub may only be used for assets classified as &quot;Public.&quot;
          Confidential or Restricted data is strictly prohibited.
        </p>
      </div>

      <Alert variant="warning" className="mb-6">
        <AlertTitle>Important</AlertTitle>
        <AlertDescription>
          Even in private repositories, confidential or restricted data must never
          be stored on GitHub. There is no formal confidentiality agreement between
          your institution and GitHub.
        </AlertDescription>
      </Alert>

      <div className="space-y-4 mb-8">
        <ChoiceCard
          title="Public Data Only"
          description="This repository contains only public information. There is no confidential, restricted, or sensitive data. The code and associated data would not harm the university if disclosed."
          icon={Globe}
          onClick={onSelectPublic}
          variant="highlight"
        />

        <ChoiceCard
          title="Contains Confidential Data"
          description="This repository contains information that requires protection due to legal, contractual, or ethical obligations. This includes sponsor-related data, third-party confidential information, or internal systems data."
          icon={Lock}
          onClick={onSelectConfidential}
          variant="danger"
        />

        <ChoiceCard
          title="Contains Restricted Data"
          description="This repository contains highly sensitive information such as PII, HIPAA-protected data, export-controlled research, or other data requiring the highest level of protection."
          icon={ShieldAlert}
          onClick={onSelectRestricted}
          variant="danger"
        />
      </div>

      <Alert variant="info" className="mb-8">
        <AlertDescription>
          <strong>Tip:</strong> Not sure how to classify your data? See{' '}
          <a
            href="https://security.university.edu/policies-and-rules"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-stratosphere hover:underline font-medium"
          >
            University Data Management, Classification, and Incident Response
            <ExternalLink className="h-3 w-3" />
          </a>
        </AlertDescription>
      </Alert>

      <div className="flex justify-start">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>
    </div>
  )
}
