'use client'

import { Button, Card, CardContent, Alert, AlertTitle, AlertDescription, VerticalStepper } from '@/components/ui'
import { ArrowLeft, ArrowRight, MessageCircle, FileText, Shield, CheckCircle, Globe, ExternalLink, Mail } from 'lucide-react'
import { UNIVERSITY_CONFIG, CONTACT_INFO } from '@/config/constants'

const RELEASE_STEPS = [
  {
    id: 'step1',
    title: 'Consult with IP Department',
    role: 'C,L',
    description: 'Initiate a conversation with the IP and Licensing department for early guidance.',
  },
  {
    id: 'step2',
    title: 'Submit IP Disclosure Form',
    role: 'C,L',
    description: 'Submit a formal IP disclosure to document the project, contributors, and funding sources.',
  },
  {
    id: 'step3',
    title: 'Legal Compliance & Cybersecurity Review',
    role: 'L',
    description: 'Ensure the release does not violate agreements or expose sensitive data.',
  },
  {
    id: 'step4',
    title: 'Receive Official Approval',
    role: 'L',
    description: 'Receive formal written approval to proceed with the public release.',
  },
  {
    id: 'step5',
    title: 'Make Repository Public',
    role: 'C',
    description: 'Switch the repository visibility from private to public.',
  },
]

interface Step1Props {
  onComplete: () => void
  onBack: () => void
}

export function Step1Consult({ onComplete, onBack }: Step1Props) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-lg bg-primary text-white">
            <MessageCircle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-dark">Step 1: Consult with IP Department</h2>
            <div className="flex gap-2 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-pine/10 text-pine font-medium">Contributor</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-stratosphere/10 text-stratosphere font-medium">Licensing Manager</span>
            </div>
          </div>
        </div>
        <p className="text-body">
          Before beginning formal paperwork, have an initial conversation with the IP and Licensing department. This informal step ensures your project is on the right track.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card variant="outlined">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-dark mb-3">What to Discuss</h3>
            <ul className="space-y-2 text-sm text-body">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Your project&apos;s goals and scope
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Any funding sources or sponsor obligations
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Third-party code or dependencies
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Preferred licensing approach
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-dark mb-3">Contact Information</h3>
            <div className="space-y-3">
              <div>
                <p className="font-medium text-dark">{CONTACT_INFO.ipOffice.name}</p>
                <a
                  href={`mailto:${CONTACT_INFO.ipOffice.email}`}
                  className="text-primary hover:underline text-sm flex items-center gap-1"
                >
                  <Mail className="h-4 w-4" />
                  {CONTACT_INFO.ipOffice.email}
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Alert variant="info" className="mb-8">
        <AlertDescription>
          <strong>Tip:</strong> This consultation is collaborative, not gatekeeping. The IP office is here to help you release your work appropriately.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button onClick={onComplete} className="gap-2">
          I&apos;ve Consulted with IP
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

interface Step2Props {
  onComplete: () => void
  onBack: () => void
}

export function Step2Disclosure({ onComplete, onBack }: Step2Props) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-lg bg-primary text-white">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-dark">Step 2: Submit IP Disclosure Form</h2>
            <div className="flex gap-2 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-pine/10 text-pine font-medium">Contributor</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-stratosphere/10 text-stratosphere font-medium">Licensing Manager</span>
            </div>
          </div>
        </div>
        <p className="text-body">
          Submit a formal IP disclosure through the university&apos;s IP portal. This officially documents your project, its contributors, and funding sources.
        </p>
      </div>

      <Card variant="highlight" className="mb-6">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-3">Information You&apos;ll Need</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <ul className="space-y-2 text-sm text-body">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-pine mt-0.5 flex-shrink-0" />
                Project name and description
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-pine mt-0.5 flex-shrink-0" />
                List of all contributors
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-pine mt-0.5 flex-shrink-0" />
                Funding sources (grants, sponsors)
              </li>
            </ul>
            <ul className="space-y-2 text-sm text-body">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-pine mt-0.5 flex-shrink-0" />
                Third-party code used
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-pine mt-0.5 flex-shrink-0" />
                Any prior publications
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-pine mt-0.5 flex-shrink-0" />
                Intended use and audience
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card variant="outlined" className="mb-8">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-3">Submit Your Disclosure</h3>
          <p className="text-sm text-body mb-4">
            Use the university&apos;s IP portal to submit your disclosure. The Licensing Manager can assist with this process if needed.
          </p>
          <a
            href={UNIVERSITY_CONFIG.ipPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            <ExternalLink className="h-4 w-4" />
            Open IP Portal
          </a>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button onClick={onComplete} className="gap-2">
          I&apos;ve Submitted Disclosure
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

interface Step3Props {
  onSecurityClear: () => void
  onSecurityFailed: () => void
  onBack: () => void
}

export function Step3Review({ onSecurityClear, onSecurityFailed, onBack }: Step3Props) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-lg bg-primary text-white">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-dark">Step 3: Legal Compliance & Cybersecurity Review</h2>
            <div className="flex gap-2 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-stratosphere/10 text-stratosphere font-medium">Licensing Manager</span>
            </div>
          </div>
        </div>
        <p className="text-body">
          The Licensing Manager facilitates a review to ensure the release doesn&apos;t create legal or security risks.
        </p>
      </div>

      <Alert variant="warning" className="mb-6">
        <AlertTitle>Important Review Areas</AlertTitle>
        <AlertDescription>
          This review checks for sponsor agreement violations, third-party confidential information, sensitive data (PII), and security risks.
        </AlertDescription>
      </Alert>

      <Card variant="outlined" className="mb-6">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-4">Confirm the Following</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-off-white">
              <p className="font-medium text-dark mb-2">Does your code contain or process PII (Personally Identifiable Information)?</p>
              <p className="text-sm text-body">This includes names, email addresses, social security numbers, health information, etc.</p>
            </div>
            <div className="p-4 rounded-lg bg-off-white">
              <p className="font-medium text-dark mb-2">Does your code contain restricted or export-controlled data?</p>
              <p className="text-sm text-body">This includes ITAR/EAR controlled research, classified information, or data with contractual restrictions.</p>
            </div>
            <div className="p-4 rounded-lg bg-off-white">
              <p className="font-medium text-dark mb-2">Have you received confirmation that the legal and cybersecurity review is complete?</p>
              <p className="text-sm text-body">The Licensing Manager should have completed their review before you proceed.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div className="flex gap-3">
          <Button variant="danger" onClick={onSecurityFailed}>
            Review Found Issues
          </Button>
          <Button onClick={onSecurityClear} className="gap-2">
            Review Passed
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

interface Step4Props {
  onComplete: () => void
  onBack: () => void
}

export function Step4Approval({ onComplete, onBack }: Step4Props) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-lg bg-primary text-white">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-dark">Step 4: Receive Official Approval</h2>
            <div className="flex gap-2 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-stratosphere/10 text-stratosphere font-medium">Licensing Manager</span>
            </div>
          </div>
        </div>
        <p className="text-body">
          Once the review is complete and a licensing strategy is agreed upon, the Licensing Manager provides formal written approval to proceed.
        </p>
      </div>

      <Card variant="highlight" className="mb-6">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-3">What to Expect</h3>
          <ul className="space-y-3 text-body">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pine/20 text-pine text-sm font-medium flex items-center justify-center">1</span>
              <span>The Licensing Manager records the decision in the university&apos;s IP database</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pine/20 text-pine text-sm font-medium flex items-center justify-center">2</span>
              <span>You receive formal written approval via email</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pine/20 text-pine text-sm font-medium flex items-center justify-center">3</span>
              <span>The approved license type is confirmed</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Alert variant="info" className="mb-8">
        <AlertDescription>
          <strong>Keep your approval email.</strong> This serves as your formal authorization to make the repository public.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button onClick={onComplete} className="gap-2">
          I&apos;ve Received Approval
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

interface Step5Props {
  onSelectLicense: (license: 'MIT' | 'AGPL' | 'NONCOMMERCIAL') => void
  onBack: () => void
}

export function Step5Release({ onSelectLicense, onBack }: Step5Props) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-lg bg-pine text-white">
            <Globe className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-dark">Step 5: Make Repository Public</h2>
            <div className="flex gap-2 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-pine/10 text-pine font-medium">Contributor</span>
            </div>
          </div>
        </div>
        <p className="text-body">
          Congratulations! You have completed the approval process. Now choose a license and make your repository public.
        </p>
      </div>

      <Alert variant="success" className="mb-6">
        <AlertTitle>Almost There!</AlertTitle>
        <AlertDescription>
          Select an appropriate open-source license below. Your license file will be generated for you.
        </AlertDescription>
      </Alert>

      <div className="space-y-4 mb-8">
        <Card
          variant="outlined"
          className="cursor-pointer hover:border-primary transition-colors"
          onClick={() => onSelectLicense('MIT')}
        >
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-dark">MIT License</h3>
                <p className="text-sm text-body mt-1">
                  A permissive license that allows almost unlimited freedom. Good default for ~80% of projects. Allows commercial use, modification, and distribution.
                </p>
              </div>
              <span className="text-xs px-2 py-1 rounded bg-pine/10 text-pine font-medium">Recommended</span>
            </div>
          </CardContent>
        </Card>

        <Card
          variant="outlined"
          className="cursor-pointer hover:border-primary transition-colors"
          onClick={() => onSelectLicense('AGPL')}
        >
          <CardContent className="pt-6">
            <h3 className="font-semibold text-dark">GNU Affero GPL v3 (AGPL)</h3>
            <p className="text-sm text-body mt-1">
              Copyleft license ensuring any commercial service built with this code remains open source. Good for encouraging commercial users to negotiate separate licenses.
            </p>
          </CardContent>
        </Card>

        <Card
          variant="outlined"
          className="cursor-pointer hover:border-primary transition-colors"
          onClick={() => onSelectLicense('NONCOMMERCIAL')}
        >
          <CardContent className="pt-6">
            <h3 className="font-semibold text-dark">Non-Commercial / Research Only</h3>
            <p className="text-sm text-body mt-1">
              Restricts usage to academic and research purposes. Makes code publicly visible for inspection and collaboration while preventing commercial use.
            </p>
          </CardContent>
        </Card>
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

interface ProgressOverviewProps {
  currentStep: number
}

export function ReleaseProcessOverview({ currentStep }: ProgressOverviewProps) {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-medium text-body mb-4 uppercase tracking-wide">Public Release Process</h3>
      <VerticalStepper steps={RELEASE_STEPS} currentStep={currentStep} />
    </div>
  )
}
