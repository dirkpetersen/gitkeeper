'use client'

import { Button, ChoiceCard } from '@/components/ui'
import { Briefcase, GraduationCap, ArrowLeft } from 'lucide-react'

interface RoleSelectionStepProps {
  onSelectEmployee: () => void
  onSelectStudent: () => void
  onBack: () => void
}

export function RoleSelectionStep({
  onSelectEmployee,
  onSelectStudent,
  onBack,
}: RoleSelectionStepProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-dark mb-3">
          What best describes your project?
        </h2>
        <p className="text-body">
          This helps us determine the appropriate process for your repository.
        </p>
      </div>

      <div className="space-y-4 mb-8">
        <ChoiceCard
          title="University Project"
          description="I'm working on this as an employee, researcher, or as part of a funded project. This includes faculty research, IT operational projects, and student work done as part of university employment or using special university resources."
          icon={Briefcase}
          onClick={onSelectEmployee}
          variant="default"
        />

        <ChoiceCard
          title="Personal / Class Project"
          description="I'm working on this for a class assignment or as a personal project using my own resources. I am not being paid by the university for this work and it's not part of a funded research project."
          icon={GraduationCap}
          onClick={onSelectStudent}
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
