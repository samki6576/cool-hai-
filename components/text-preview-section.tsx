"use client"

import { Card } from "@/components/ui/card"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

interface TextPreviewSectionProps {
  text: string
}

export default function TextPreviewSection({ text }: TextPreviewSectionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const wordCount = text.trim().split(/\s+/).length
  const charCount = text.length

  return (
    <Card className="bg-white dark:bg-slate-800 p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900 dark:text-white">Extracted Text</h3>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1 text-sm rounded-lg transition-colors"
            style={{
              backgroundColor: "#A4193D10",
              color: "#A4193D",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#A4193D20")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#A4193D10")}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="flex gap-4 text-sm">
          <div className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
            <p className="text-slate-600 dark:text-slate-400">Words</p>
            <p className="font-semibold text-slate-900 dark:text-white">{wordCount}</p>
          </div>
          <div className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
            <p className="text-slate-600 dark:text-slate-400">Characters</p>
            <p className="font-semibold text-slate-900 dark:text-white">{charCount}</p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4 max-h-64 overflow-y-auto border border-slate-200 dark:border-slate-700">
          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap break-words">
            {text}
          </p>
        </div>
      </div>
    </Card>
  )
}
