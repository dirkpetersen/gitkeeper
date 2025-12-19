'use client'

import { Button, Card, CardContent } from '@/components/ui'
import { Shield, GitBranch, FileText, ArrowRight } from 'lucide-react'

interface WelcomeStepProps {
  onStart: () => void
}

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <div className="max-w-3xl mx-auto text-center">
      {/* Hero Section */}
      <div className="mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary mb-6 shadow-lg shadow-primary/30">
          <Shield className="h-10 w-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-dark mb-4">
          Welcome to GitKeeper
        </h1>
        <p className="text-xl text-body max-w-2xl mx-auto">
          Your guide to navigating IP evaluation, data classification, and GitHub
          policies. Let&apos;s ensure your code is properly licensed and compliant.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card variant="outlined" className="text-left">
          <CardContent className="pt-6">
            <div className="p-3 rounded-lg bg-primary-50 inline-block mb-4">
              <GitBranch className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-dark mb-2">GitHub Guidance</h3>
            <p className="text-sm text-body">
              Step-by-step guidance for releasing code publicly or keeping it
              private with proper licensing.
            </p>
          </CardContent>
        </Card>

        <Card variant="outlined" className="text-left">
          <CardContent className="pt-6">
            <div className="p-3 rounded-lg bg-pine/10 inline-block mb-4">
              <Shield className="h-6 w-6 text-pine" />
            </div>
            <h3 className="font-semibold text-dark mb-2">Data Protection</h3>
            <p className="text-sm text-body">
              Ensure your repository meets data classification requirements
              before going public.
            </p>
          </CardContent>
        </Card>

        <Card variant="outlined" className="text-left">
          <CardContent className="pt-6">
            <div className="p-3 rounded-lg bg-stratosphere/10 inline-block mb-4">
              <FileText className="h-6 w-6 text-stratosphere" />
            </div>
            <h3 className="font-semibold text-dark mb-2">License Generation</h3>
            <p className="text-sm text-body">
              Generate the correct LICENSE file for your project based on your
              specific needs.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* CTA */}
      <Button size="lg" onClick={onStart} className="gap-2">
        Get Started
        <ArrowRight className="h-5 w-5" />
      </Button>

      <p className="mt-4 text-sm text-body">
        This wizard takes about 2-5 minutes to complete
      </p>
    </div>
  )
}
