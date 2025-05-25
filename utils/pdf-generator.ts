import jsPDF from "jspdf"
import html2canvas from "html2canvas"

export interface PDFGenerationOptions {
  filename?: string
  quality?: number
  format?: "a4" | "letter" | "legal"
  orientation?: "portrait" | "landscape"
}

export class PDFGenerator {
  private pdf: jsPDF
  private pageWidth: number
  private pageHeight: number

  constructor(options: PDFGenerationOptions = {}) {
    const { format = "a4", orientation = "portrait" } = options

    this.pdf = new jsPDF({
      orientation,
      unit: "mm",
      format,
      compress: true,
    })

    // Get exact page dimensions in mm
    const pageInfo = this.pdf.internal.pageSize
    this.pageWidth = pageInfo.getWidth()
    this.pageHeight = pageInfo.getHeight()
  }

  async addPageFromElement(element: HTMLElement, isFirstPage = false): Promise<void> {
    if (!isFirstPage) {
      this.pdf.addPage()
    }

    try {
      // Wait for all images to load
      await this.waitForImages(element)

      // Create high-quality canvas
      const canvas = await html2canvas(element, {
        scale: 3, // Higher scale for better quality
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        logging: false,
        imageTimeout: 15000,
        removeContainer: true,
        foreignObjectRendering: true,
        onclone: (clonedDoc, clonedElement) => {
          // Ensure proper styling in cloned document
          const style = clonedDoc.createElement("style")
          style.textContent = `
            * {
              -webkit-print-color-adjust: exact !important;
              color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            img {
              max-width: 100% !important;
              height: auto !important;
            }
          `
          clonedDoc.head.appendChild(style)

          // Fix any broken images
          const images = clonedElement.querySelectorAll("img")
          images.forEach((img) => {
            if (img.src.startsWith("blob:") || img.src.includes("placeholder")) {
              img.style.display = "none"
            }
          })
        },
      })

      // Convert to high-quality JPEG
      const imgData = canvas.toDataURL("image/jpeg", 0.98)

      // Calculate dimensions to fit page exactly
      const canvasAspectRatio = canvas.width / canvas.height
      const pageAspectRatio = this.pageWidth / this.pageHeight

      let imgWidth = this.pageWidth
      let imgHeight = this.pageHeight

      // Maintain aspect ratio while fitting to page
      if (canvasAspectRatio > pageAspectRatio) {
        imgHeight = this.pageWidth / canvasAspectRatio
      } else {
        imgWidth = this.pageHeight * canvasAspectRatio
      }

      // Center the image on the page
      const x = (this.pageWidth - imgWidth) / 2
      const y = (this.pageHeight - imgHeight) / 2

      this.pdf.addImage(imgData, "JPEG", x, y, imgWidth, imgHeight, undefined, "FAST")
    } catch (error) {
      console.error("Error generating PDF page:", error)

      // Add error page
      this.pdf.setFontSize(16)
      this.pdf.setTextColor(255, 0, 0)
      this.pdf.text("Error: Could not render this page", 20, 30)
      this.pdf.setFontSize(12)
      this.pdf.setTextColor(0, 0, 0)
      this.pdf.text("Please try again or contact support", 20, 50)
    }
  }

  private async waitForImages(element: HTMLElement): Promise<void> {
    const images = element.querySelectorAll("img")
    const imagePromises = Array.from(images).map((img) => {
      return new Promise<void>((resolve) => {
        if (img.complete) {
          resolve()
        } else {
          img.onload = () => resolve()
          img.onerror = () => resolve() // Continue even if image fails
          // Timeout after 5 seconds
          setTimeout(() => resolve(), 5000)
        }
      })
    })

    await Promise.all(imagePromises)
    // Additional wait for any remaining rendering
    await new Promise((resolve) => setTimeout(resolve, 500))
  }

  save(filename: string): void {
    this.pdf.save(filename)
  }

  getBlob(): Blob {
    return this.pdf.output("blob")
  }
}
