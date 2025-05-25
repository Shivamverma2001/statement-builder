"use client"

import { Card } from "@/components/ui/card"
import { useGlobalConfig } from "@/contexts/global-config-context"

export function TitlePagePreview() {
  const { config } = useGlobalConfig()
  const { layout, branding, colorTheme } = config

  // Apply page size and orientation styles
  const getPageStyle = () => {
    let width, height

    // Set dimensions based on page size
    switch (layout.pageSize) {
      case "a4":
        width = 210
        height = 297
        break
      case "letter":
        width = 216
        height = 279
        break
      case "legal":
        width = 216
        height = 356
        break
      default:
        width = 210
        height = 297
    }

    // Swap dimensions if landscape
    if (layout.orientation === "landscape") {
      ;[width, height] = [height, width]
    }

    // Scale down for preview
    const scale = 0.5

    // Add background image if available
    const backgroundStyles = branding.titlePageBackground
      ? {
          backgroundImage: `url(${branding.titlePageBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }
      : {}

    // Apply opacity to background
    const overlayStyle = branding.titlePageBackground
      ? {
          position: "relative" as const,
          "&::before": {
            content: '""',
            position: "absolute" as const,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: `rgba(255, 255, 255, ${1 - Number(branding.backgroundOpacity) / 100})`,
            zIndex: 1,
          },
        }
      : {}

    return {
      width: `${width * scale}mm`,
      height: `${height * scale}mm`,
      backgroundColor: colorTheme.backgroundColor,
      margin: "0 auto",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      position: "relative" as const,
      overflow: "hidden" as const,
      ...backgroundStyles,
      ...overlayStyle,
    }
  }

  return (
    <Card className="overflow-hidden p-4">
      <div style={getPageStyle()} className="rounded-lg border">
        {/* Overlay for opacity control */}
        {branding.titlePageBackground && (
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: `rgba(255, 255, 255, ${1 - Number(branding.backgroundOpacity) / 100})`,
              zIndex: 1,
            }}
          />
        )}

        {/* Title page content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center p-4 text-center">
          {/* Logo */}
          {branding.logo && (
            <div className="mb-4">
              <img
                src={branding.logo || "/placeholder.svg"}
                alt="Company Logo"
                className="mx-auto h-8 w-auto object-contain"
              />
            </div>
          )}

          {/* Title */}
          <h1
            className="mb-2 text-lg font-bold"
            style={{
              fontFamily: branding.headingFont,
              color: colorTheme.headingTextColor,
              fontSize: `${Number.parseInt(branding.headingSizes.h1.size) / 2}px`,
              fontWeight: branding.headingSizes.h1.weight,
            }}
          >
            Quarterly Portfolio Statement
          </h1>

          {/* Subtitle */}
          <p
            className="mb-6 text-xs"
            style={{
              fontFamily: branding.bodyFont,
              color: colorTheme.mutedTextColor,
              fontSize: `${Number.parseInt(branding.bodyTextSize.size) / 2}px`,
              fontWeight: branding.bodyTextSize.weight,
            }}
          >
            Q1 2024
          </p>

          {/* Client info */}
          <div
            className="mt-auto rounded-md border border-muted p-2"
            style={{
              fontFamily: branding.bodyFont,
              color: colorTheme.bodyTextColor,
            }}
          >
            <p className="text-xs font-medium">John Doe</p>
            <p className="text-[8px]">Account #12345</p>
            <p className="text-[8px]">January 1 - March 31, 2024</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
