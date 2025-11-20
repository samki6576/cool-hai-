"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, FileText } from "lucide-react"
import jsPDF from "jspdf"

interface PdfDownloadSectionProps {
  text: string
  images: string[]
}

export default function PdfDownloadSection({ text, images }: PdfDownloadSectionProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const generatePDF = async () => {
    setIsGenerating(true)
    try {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      const pageHeight = pdf.internal.pageSize.getHeight()
      const pageWidth = pdf.internal.pageSize.getWidth()
      const margin = 15
      const maxWidth = pageWidth - 2 * margin

      // Add title
      pdf.setFontSize(18)
      pdf.text("Samra Cool Hai - Extracted Text", margin, margin)

      // Add metadata
      pdf.setFontSize(10)
      pdf.setTextColor(100)
      pdf.text(`Generated: ${new Date().toLocaleString()}`, margin, margin + 8)
      pdf.setTextColor(0)

      let yPosition = margin + 15

      // Add extracted text
      pdf.setFontSize(11)
      const splitText = pdf.splitTextToSize(text, maxWidth)

      splitText.forEach((line: string) => {
        if (yPosition > pageHeight - margin) {
          pdf.addPage()
          yPosition = margin
        }
        pdf.text(line, margin, yPosition)
        yPosition += 5
      })

      // Add images if available
      if (images.length > 0) {
        pdf.addPage()
        yPosition = margin
        pdf.setFontSize(14)
        pdf.text("Original Images", margin, yPosition)
        yPosition += 10

        for (const image of images) {
          if (yPosition > pageHeight - margin - 50) {
            pdf.addPage()
            yPosition = margin
          }

          const img = new Image()
          img.crossOrigin = "anonymous"
          img.src = image

          await new Promise((resolve) => {
            img.onload = () => {
              const imgWidth = maxWidth
              const imgHeight = (img.height / img.width) * imgWidth

              if (imgHeight > pageHeight - margin * 2) {
                const scaledHeight = pageHeight - margin * 2
                const scaledWidth = (img.width / img.height) * scaledHeight
                pdf.addImage(image, "JPEG", (pageWidth - scaledWidth) / 2, yPosition, scaledWidth, scaledHeight)
                yPosition += scaledHeight + 10
              } else {
                pdf.addImage(image, "JPEG", (pageWidth - imgWidth) / 2, yPosition, imgWidth, imgHeight)
                yPosition += imgHeight + 10
              }
              resolve(null)
            }
            img.onerror = () => resolve(null)
          })
        }
      }

      pdf.save("samra-cool-hai.pdf")
    } catch (error) {
      console.error("PDF Generation Error:", error)
      alert("Error generating PDF. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    /* Updated gradient background from blue/indigo to maroon/orange */
    <Card
      className="bg-gradient-to-br from-[#A4193D]/10 to-orange-100 dark:from-[#A4193D]/20 dark:to-orange-900/30 p-6"
      style={{ borderColor: "#A4193D20" }}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#A4193D" }}>
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Ready to Download</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">Your PDF is ready to generate and download</p>
          </div>
        </div>

        <Button
          onClick={generatePDF}
          disabled={isGenerating}
          className="w-full text-white font-semibold py-6 hover:opacity-90"
          style={{
            background: `linear-gradient(to right, #A4193D, #8B1538)`,
          }}
        >
          <Download className="w-5 h-5 mr-2" />
          {isGenerating ? "Generating PDF..." : "Download as PDF"}
        </Button>

        <p className="text-xs text-slate-600 dark:text-slate-400 text-center">
          PDF will include extracted text and original images
        </p>
      </div>
    </Card>
  )
}
