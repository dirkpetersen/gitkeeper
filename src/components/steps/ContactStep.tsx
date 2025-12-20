'use client'

import { Button, Card, CardContent } from '@/components/ui'
import { ArrowLeft, Mail, Phone, ExternalLink, Building2, BookOpen } from 'lucide-react'
import { CONTACT_INFO } from '@/config/constants'

interface ContactStepProps {
  onBack: () => void
}

export function ContactStep({ onBack }: ContactStepProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-luminance/20 mb-4">
          <Mail className="h-8 w-8 text-dark" />
        </div>
        <h2 className="text-3xl font-bold text-dark mb-3">
          Need Help Deciding?
        </h2>
        <p className="text-body">
          If you&apos;re unsure whether your project qualifies as a university or personal project,
          these resources can help you make the right determination.
        </p>
      </div>

      <div className="space-y-6 mb-8">
        <Card variant="elevated">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-dark text-lg mb-1">
                  {CONTACT_INFO.ipOffice.name}
                </h3>
                <p className="text-sm text-body mb-4">
                  The IP office can help clarify ownership questions, explain university policies,
                  and guide you through the disclosure process if needed.
                </p>
                <div className="space-y-2">
                  <a
                    href={`mailto:${CONTACT_INFO.ipOffice.email}`}
                    className="flex items-center gap-2 text-primary hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    {CONTACT_INFO.ipOffice.email}
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-pine/10">
                <BookOpen className="h-6 w-6 text-pine" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-dark text-lg mb-1">
                  University Library
                </h3>
                <p className="text-sm text-body mb-4">
                  The library offers resources on copyright, open access publishing, and
                  research data management. They can help with questions about licensing
                  and sharing your work.
                </p>
                <div className="space-y-2">
                  <a
                    href="mailto:library@university.edu"
                    className="flex items-center gap-2 text-pine hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    library@university.edu
                  </a>
                  <a
                    href="https://library.university.edu/copyright"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-pine hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Copyright & Licensing Resources
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card variant="outlined" className="mb-8">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-dark mb-3">Common Questions They Can Help With</h3>
          <ul className="space-y-2 text-sm text-body">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Was this project created using university resources or funding?
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Does my employment status affect ownership of my code?
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              What if my project started as personal but evolved into research?
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              How do I handle code that includes contributions from multiple sources?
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
