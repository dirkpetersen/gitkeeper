'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Copy, Check, Download } from 'lucide-react'

export interface CodeBlockProps {
  code: string
  filename?: string
  language?: string
  className?: string
}

export function CodeBlock({ code, filename, language, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename || 'LICENSE'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className={cn('rounded-xl overflow-hidden border border-nav', className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-dark text-white">
        <div className="flex items-center gap-2">
          {filename && (
            <span className="text-sm font-mono text-white/80">{filename}</span>
          )}
          {language && (
            <span className="text-xs px-2 py-0.5 rounded bg-white/10">
              {language}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-2 rounded hover:bg-white/10 transition-colors"
            aria-label={copied ? 'Copied!' : 'Copy to clipboard'}
          >
            {copied ? (
              <Check className="h-4 w-4 text-pine" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 rounded hover:bg-white/10 transition-colors"
            aria-label="Download file"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Code Content */}
      <pre className="p-4 bg-off-white overflow-x-auto">
        <code className="text-sm font-mono text-dark whitespace-pre-wrap break-words">
          {code}
        </code>
      </pre>
    </div>
  )
}
