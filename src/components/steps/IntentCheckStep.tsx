'use client'

import { Button, ChoiceCard, Alert, AlertDescription } from '@/components/ui'
import { Lock, Globe, ArrowLeft } from 'lucide-react'

interface IntentCheckStepProps {
  onSelectPrivate: () => void
  onSelectPublic: () => void
  onBack: () => void
}

export function IntentCheckStep({
  onSelectPrivate,
  onSelectPublic,
  onBack,
}: IntentCheckStepProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-dark mb-3">
          What is your intent for this repository?
        </h2>
        <p className="text-body">
          Both options require a LICENSE file. Public release requires additional
          steps.
        </p>
      </div>

      <Alert variant="info" className="mb-6">
        <AlertDescription>
          <strong>Best Practice:</strong> Every repository, including private ones,
          must contain a LICENSE file to eliminate ambiguity about usage rights.
        </AlertDescription>
      </Alert>

      <div className="space-y-4 mb-8">
        <ChoiceCard
          title="Keep Repository Private"
          description="I want to keep this repository private (at least for now). I need a LICENSE file that clearly states the code is proprietary and grants inspection rights only."
          icon={Lock}
          onClick={onSelectPrivate}
          variant="default"
        />

        <ChoiceCard
          title="Make Repository Public"
          description="I want to release this repository publicly. I understand this requires completing the formal 5-step release process, including IP disclosure and reviews."
          icon={Globe}
          onClick={onSelectPublic}
          variant="highlight"
        />
      </div>

      <div className="flex justify-start">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>
    </div>
  )
}
