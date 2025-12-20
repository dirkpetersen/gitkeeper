'use client'

import { useState } from 'react'
import { Button, Card, CardContent, Alert, AlertTitle, AlertDescription, ChoiceCard, Modal } from '@/components/ui'
import { ArrowLeft, ArrowRight, UserCheck, Briefcase, GraduationCap, TrendingUp, Github, ExternalLink, Star, Award, Users } from 'lucide-react'

interface StudentOwnershipProps {
  onOwnsIP: () => void
  onUniversityIP: () => void
  onBack: () => void
}

export function StudentOwnershipStep({ onOwnsIP, onUniversityIP, onBack }: StudentOwnershipProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-pine/10 mb-4">
          <GraduationCap className="h-8 w-8 text-pine" />
        </div>
        <h2 className="text-3xl font-bold text-dark mb-3">
          Let&apos;s Clarify IP Ownership
        </h2>
        <p className="text-body">
          Whether you own your code depends on the context in which it was created.
        </p>
      </div>

      <Alert variant="info" className="mb-6">
        <AlertDescription>
          <strong>Key Principle:</strong> When working on class projects or personal projects using your own resources, students typically own their IP. When paid by the university or using special resources, the university is the IP steward.
        </AlertDescription>
      </Alert>

      <div className="space-y-4 mb-8">
        <ChoiceCard
          title="I Own This Code"
          description="This is my personal project or class assignment. I am not being paid by the university for this work, it's not part of a university sponsored project, and I'm not using special university resources unavailable to other students."
          icon={UserCheck}
          onClick={onOwnsIP}
          variant="highlight"
        />

        <ChoiceCard
          title="University is the IP Steward"
          description="I created this while being paid by the university, as part of a university sponsored project, or while using access to special university resources not available to the general student body."
          icon={Briefcase}
          onClick={onUniversityIP}
          variant="default"
        />
      </div>

      <Card variant="outlined" className="mb-8">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-3">Examples of &quot;Special University Resources&quot;</h3>
          <ul className="space-y-2 text-sm text-body">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Access to specialized lab equipment not available to general students
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Proprietary datasets or software provided through research programs
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Work done under a research assistantship or fellowship
            </li>
          </ul>
        </CardContent>
      </Card>

      <div className="flex justify-start">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>
    </div>
  )
}

interface StudentCareerProps {
  onContinue: () => void
  onBack: () => void
}

export function StudentCareerStep({ onContinue, onBack }: StudentCareerProps) {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-pine/10 mb-4">
          <TrendingUp className="h-8 w-8 text-pine" />
        </div>
        <h2 className="text-3xl font-bold text-dark mb-3">
          Build Your Professional Profile
        </h2>
        <p className="text-body">
          Publishing your code is at your discretion. Doing so builds your professional profile and contribution graph.
        </p>
      </div>

      <Alert variant="success" className="mb-6">
        <AlertTitle>Good News!</AlertTitle>
        <AlertDescription>
          Since you own this code, you have complete freedom in how you publish and license it.
        </AlertDescription>
      </Alert>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card variant="elevated">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-pine/10">
                <Github className="h-5 w-5 text-pine" />
              </div>
              <h3 className="font-semibold text-dark">The Contribution Graph</h3>
            </div>
            <p className="text-sm text-body mb-4">
              Your GitHub contribution graph (the grid of green squares) is increasingly important for employability. Recruiters and hiring algorithms actively use it as a screening tool.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="text-primary hover:underline text-sm font-medium inline-flex items-center gap-1"
            >
              Learn more about why this matters
              <ExternalLink className="h-3 w-3" />
            </button>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-luminance/20">
                <Award className="h-5 w-5 text-dark" />
              </div>
              <h3 className="font-semibold text-dark">Portfolio & Proof of Work</h3>
            </div>
            <p className="text-sm text-body">
              Public repositories serve as a portfolio of your skills. They provide concrete evidence of your abilities that goes beyond what a resume can show.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card variant="highlight" className="mb-8">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-4">Why Public &gt; Private for Career Growth</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-dark">Visibility</p>
              <p className="text-xs text-body mt-1">Your work can be discovered by potential employers</p>
            </div>
            <div className="text-center p-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-pine/10 mb-3">
                <Users className="h-6 w-6 text-pine" />
              </div>
              <p className="text-sm font-medium text-dark">Collaboration</p>
              <p className="text-xs text-body mt-1">Open source contributions show teamwork skills</p>
            </div>
            <div className="text-center p-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-stratosphere/10 mb-3">
                <TrendingUp className="h-6 w-6 text-stratosphere" />
              </div>
              <p className="text-sm font-medium text-dark">Growth</p>
              <p className="text-xs text-body mt-1">Commit history shows your learning journey</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button onClick={onContinue} className="gap-2">
          Choose a License
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Why Your GitHub Profile Matters"
      >
        <div className="space-y-4">
          <p className="text-body">
            A strong public GitHub profile is increasingly critical for technical careers. Here&apos;s why:
          </p>

          <div className="p-4 rounded-lg bg-off-white">
            <h4 className="font-semibold text-dark mb-2">Recruiters Use It</h4>
            <p className="text-sm text-body">
              Many tech recruiters actively search GitHub to find candidates. A sparse or non-existent contribution history can significantly harm your employability.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-off-white">
            <h4 className="font-semibold text-dark mb-2">Hiring Algorithms</h4>
            <p className="text-sm text-body">
              Some companies use automated tools to analyze GitHub profiles as part of their screening process. Your contribution graph is part of this analysis.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-off-white">
            <h4 className="font-semibold text-dark mb-2">Private ≠ Professional</h4>
            <p className="text-sm text-body">
              Work done on private repositories or internal university GitLab servers doesn&apos;t build your public profile. Only public contributions count toward your visible history.
            </p>
          </div>

          <Alert variant="warning">
            <AlertDescription>
              <strong>Note:</strong> This doesn&apos;t mean you should make everything public. Sensitive projects or work-in-progress code can stay private. But when you can publish, consider doing so.
            </AlertDescription>
          </Alert>
        </div>
      </Modal>
    </div>
  )
}

interface StudentLicenseProps {
  onSelectLicense: (license: 'MIT' | 'AGPL' | 'PROPRIETARY' | 'NONCOMMERCIAL') => void
  onBack: () => void
}

export function StudentLicenseStep({ onSelectLicense, onBack }: StudentLicenseProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-dark mb-3">
          Choose Your License
        </h2>
        <p className="text-body">
          Select how you want others to be able to use your code.
        </p>
      </div>

      <div className="space-y-4 mb-8">
        <Card
          variant="outlined"
          className="cursor-pointer hover:border-pine transition-colors"
          onClick={() => onSelectLicense('MIT')}
        >
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-dark">MIT License</h3>
                <p className="text-sm text-body mt-1">
                  Maximum freedom. Anyone can use, modify, and distribute your code, even commercially. Simple and widely understood.
                </p>
              </div>
              <span className="text-xs px-2 py-1 rounded bg-pine/10 text-pine font-medium">Popular</span>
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
              Copyleft license. Anyone using your code must also open-source their changes. Good if you want to ensure derivatives stay open.
            </p>
          </CardContent>
        </Card>

        <Card
          variant="outlined"
          className="cursor-pointer hover:border-primary transition-colors"
          onClick={() => onSelectLicense('NONCOMMERCIAL')}
        >
          <CardContent className="pt-6">
            <h3 className="font-semibold text-dark">Non-Commercial Only</h3>
            <p className="text-sm text-body mt-1">
              Allow others to use your code for learning and research, but not for commercial purposes.
            </p>
          </CardContent>
        </Card>

        <Card
          variant="outlined"
          className="cursor-pointer hover:border-luminance transition-colors"
          onClick={() => onSelectLicense('PROPRIETARY')}
        >
          <CardContent className="pt-6">
            <h3 className="font-semibold text-dark">Keep Private (Proprietary)</h3>
            <p className="text-sm text-body mt-1">
              Not ready to share yet? Generate a proprietary license that reserves all rights. You can always change this later.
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
