import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GitKeeper - IP & GitHub Guidance Wizard',
  description:
    'Interactive decision support tool for navigating IP evaluation, data classification, and GitHub policies.',
  keywords: ['GitHub', 'IP', 'licensing', 'open source', 'compliance'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  )
}
