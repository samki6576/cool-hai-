"use client"

import { useState } from "react"
import ImageUploadSection from "@/components/image-upload-section"
import TextPreviewSection from "@/components/text-preview-section"
import PdfDownloadSection from "@/components/pdf-download-section"
import InstallButton from "@/components/install-button"

export default function Home() {
  const [extractedText, setExtractedText] = useState<string>("")
  const [images, setImages] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <div
        className="border-b dark:border-slate-800 bg-[#F0EDCC]/90 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-40"
        style={{ borderBottomColor: "#A4193D20" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#A4193D] to-[#8B1538] bg-clip-text text-transparent">
                Samra Cool Hai
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">Convert images to text-searchable PDFs</p>
            </div>
            <div className="flex items-center gap-4">
              <InstallButton />
              <div className="hidden sm:flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#A4193D] to-[#8B1538] rounded-xl shadow-lg">
                <span className="text-white text-lg font-bold">📄</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Upload */}
          <div>
            <ImageUploadSection
              onImagesChange={setImages}
              onTextExtracted={setExtractedText}
              isProcessing={isProcessing}
              setIsProcessing={setIsProcessing}
            />
          </div>

          {/* Right Column - Preview & Download */}
          <div className="space-y-6">
            {extractedText && (
              <>
                <TextPreviewSection text={extractedText} />
                <PdfDownloadSection text={extractedText} images={images} />
              </>
            )}
            {!extractedText && images.length === 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-xl p-8 text-center border-2 border-dashed border-slate-300 dark:border-slate-600">
                <p className="text-slate-500 dark:text-slate-400">Upload or capture images to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
