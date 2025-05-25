"use client"

import { useState } from "react"
import { PDFGenerator, type PDFGenerationOptions } from "@/utils/pdf-generator"
import { useGlobalConfig } from "@/contexts/global-config-context"
import { useToast } from "@/hooks/use-toast"

export function usePDFGenerator() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const { config } = useGlobalConfig()
  const { toast } = useToast()

  const generateStatementPDF = async (templateName: string): Promise<void> => {
    setIsGenerating(true)
    setProgress(0)

    try {
      // Show initial progress
      setProgress(5)

      const options: PDFGenerationOptions = {
        filename: `${templateName.replace(/\s+/g, "_")}_Statement_${new Date().toISOString().split("T")[0]}.pdf`,
        format: config.layout.pageSize as "a4" | "letter" | "legal",
        orientation: config.layout.orientation as "portrait" | "landscape",
        quality: 0.98,
      }

      const pdfGenerator = new PDFGenerator(options)
      setProgress(10)

      // Find the preview container
      const previewContainer = document.querySelector("[data-pdf-preview]")
      if (!previewContainer) {
        throw new Error("Preview container not found. Please ensure the preview is visible.")
      }

      // Get all page elements
      const pageElements = previewContainer.querySelectorAll("[data-pdf-page]") as NodeListOf<HTMLElement>

      if (pageElements.length === 0) {
        throw new Error("No pages found to export. Please ensure sections are enabled.")
      }

      setProgress(20)

      toast({
        title: "Generating PDF",
        description: `Processing ${pageElements.length} pages...`,
      })

      // Process each page
      for (let i = 0; i < pageElements.length; i++) {
        const progressPercent = 20 + ((i + 1) / pageElements.length) * 70 // 20% to 90%
        setProgress(progressPercent)

        const pageElement = pageElements[i]

        // Ensure the page is visible and properly sized
        pageElement.style.display = "block"
        pageElement.style.visibility = "visible"

        await pdfGenerator.addPageFromElement(pageElement, i === 0)

        // Small delay to prevent browser freezing
        await new Promise((resolve) => setTimeout(resolve, 200))
      }

      setProgress(95)

      // Save the PDF
      pdfGenerator.save(options.filename!)
      setProgress(100)

      toast({
        title: "PDF Generated Successfully",
        description: `${templateName} has been downloaded.`,
      })
    } catch (error) {
      console.error("PDF generation failed:", error)

      toast({
        title: "PDF Generation Failed",
        description: error instanceof Error ? error.message : "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
      setProgress(0)
    }
  }

  return {
    generateStatementPDF,
    isGenerating,
    progress,
  }
}
