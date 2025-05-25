"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Download, Printer, Share2, ZoomIn, ZoomOut } from "lucide-react"
import { StatementPreview } from "@/components/statement-preview"
import { useGlobalConfig } from "@/contexts/global-config-context"
import { useState } from "react"
import { usePDFGenerator } from "@/hooks/use-pdf-generator"
import { Progress } from "@/components/ui/progress"

interface PreviewModalProps {
  onClose: () => void
  templateName: string
}

export function PreviewModal({ onClose, templateName }: PreviewModalProps) {
  const { config } = useGlobalConfig()
  const [zoom, setZoom] = useState(0.5) // Start at 50% zoom for better overview
  const { generateStatementPDF, isGenerating, progress } = usePDFGenerator()

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 2))
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.2))

  const handleDownloadPDF = async () => {
    await generateStatementPDF(templateName)
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh]">
        <DialogHeader>
          <DialogTitle style={{ fontFamily: config.branding.headingFont }}>Preview: {templateName}</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-2 mb-4">
          <Button variant="outline" size="sm" onClick={handleZoomOut}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="sm" onClick={handleZoomIn}>
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>

        <div
          className="flex-1 overflow-auto bg-gray-100 p-8"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "top left",
            width: `${100 / zoom}%`,
            height: `${100 / zoom}%`,
          }}
        >
          <StatementPreview />
        </div>

        <DialogFooter className="flex flex-col gap-4">
          {isGenerating && (
            <div className="w-full">
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                <span>Generating PDF...</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="w-full" />
            </div>
          )}

          <div className="flex flex-row items-center justify-between w-full sm:justify-between">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Printer className="mr-2 h-4 w-4" />
                Print
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownloadPDF} disabled={isGenerating}>
                <Download className="mr-2 h-4 w-4" />
                {isGenerating ? "Generating..." : "Download PDF"}
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
            <Button onClick={onClose} disabled={isGenerating}>
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
