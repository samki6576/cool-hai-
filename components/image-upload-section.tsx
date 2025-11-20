"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Tesseract from "tesseract.js"
import { Upload, Camera, X } from "lucide-react"

interface ImageUploadSectionProps {
  onImagesChange: (images: string[]) => void
  onTextExtracted: (text: string) => void
  isProcessing: boolean
  setIsProcessing: (processing: boolean) => void
}

export default function ImageUploadSection({
  onImagesChange,
  onTextExtracted,
  isProcessing,
  setIsProcessing,
}: ImageUploadSectionProps) {
  const [images, setImages] = useState<string[]>([])
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const processImages = async (imageSrcs: string[]) => {
    setIsProcessing(true)
    setProgress(0)
    let allText = ""

    try {
      for (let i = 0; i < imageSrcs.length; i++) {
        const result = await Tesseract.recognize(imageSrcs[i], "eng", {
          logger: (m) => {
            if (m.status === "recognizing") {
              const currentProgress = Math.round((i / imageSrcs.length) * 100 + (m.progress * 100) / imageSrcs.length)
              setProgress(currentProgress)
            }
          },
        })
        allText += result.data.text + "\n\n"
      }
      onTextExtracted(allText)
    } catch (error) {
      console.error("OCR Error:", error)
      alert("Error processing images. Please try again.")
    } finally {
      setIsProcessing(false)
      setProgress(0)
    }
  }

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return

    const fileArray = Array.from(files)
    const newImages: string[] = []

    let loadedCount = 0
    fileArray.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        if (e.target?.result) {
          newImages.push(e.target.result as string)
          loadedCount++
          if (loadedCount === fileArray.length) {
            const updatedImages = [...images, ...newImages]
            setImages(updatedImages)
            onImagesChange(updatedImages)
            processImages(updatedImages)
          }
        }
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index)
    setImages(updatedImages)
    onImagesChange(updatedImages)
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white dark:bg-slate-800 border-2 border-dashed border-[#A4193D]/30 dark:border-[#A4193D]/50 hover:border-[#A4193D]/60 transition-colors p-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#A4193D]/10 to-orange-100 dark:from-[#A4193D]/20 dark:to-orange-900/20 rounded-full flex items-center justify-center">
              <Upload className="w-8 h-8" style={{ color: "#A4193D" }} />
            </div>
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Drag & drop images here</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">or click to select files</p>
          </div>
          <div className="flex gap-3 justify-center pt-2">
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              style={{ backgroundColor: "#A4193D" }}
              className="hover:opacity-90 text-white"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Image
            </Button>
            <Button onClick={() => cameraInputRef.current?.click()} variant="outline" disabled={isProcessing}>
              <Camera className="w-4 h-4 mr-2" />
              Take Photo
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFileUpload(e.target.files)}
            disabled={isProcessing}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleFileUpload(e.target.files)}
            disabled={isProcessing}
          />
        </div>
      </Card>

      {/* Progress Bar */}
      {isProcessing && (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Processing images...</p>
            <span className="text-sm font-semibold" style={{ color: "#A4193D" }}>
              {progress}%
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(to right, #A4193D, #8B1538)`,
              }}
            />
          </div>
        </div>
      )}

      {/* Image Gallery */}
      {images.length > 0 && (
        <Card className="bg-white dark:bg-slate-800 p-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Selected Images ({images.length})</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
