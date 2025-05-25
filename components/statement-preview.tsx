"use client"

import type React from "react"

import { useGlobalConfig } from "@/contexts/global-config-context"

export function StatementPreview() {
  const { config } = useGlobalConfig()
  const { layout, headerFooter, branding, colorTheme, pagination, sections } = config

  const enabledSections = sections.filter((section) => section.enabled).sort((a, b) => a.order - b.order)

  const getPageStyle = (): React.CSSProperties => {
    // Convert to pixels for better rendering
    const mmToPx = 3.779527559 // 1mm = 3.779527559px at 96 DPI

    let width = 210 * mmToPx // A4 width in px
    let height = 297 * mmToPx // A4 height in px

    if (config.layout.pageSize === "letter") {
      width = 216 * mmToPx // 8.5 inches
      height = 279 * mmToPx // 11 inches
    } else if (config.layout.pageSize === "legal") {
      width = 216 * mmToPx // 8.5 inches
      height = 356 * mmToPx // 14 inches
    }

    if (layout.orientation === "landscape") {
      ;[width, height] = [height, width]
    }

    return {
      width: `${width}px`,
      height: `${height}px`,
      backgroundColor: colorTheme.backgroundColor,
      fontFamily: branding.bodyFont,
      fontSize: `${branding.bodyTextSize.size}pt`,
      color: colorTheme.bodyTextColor,
      position: "relative",
      overflow: "hidden",
      boxSizing: "border-box",
      margin: "0",
      padding: "0",
    }
  }

  const getMarginStyle = () => {
    const marginPx = layout.margins * 3.779527559 // Convert mm to px
    return {
      margin: `${marginPx}px`,
      height: `calc(100% - ${marginPx * 2}px)`,
      width: `calc(100% - ${marginPx * 2}px)`,
    }
  }

  const renderHeader = () => {
    if (!headerFooter.showHeader) return null

    const heightMap = {
      small: "40px",
      medium: "60px",
      large: "80px",
    }

    return (
      <div
        className={`flex items-center justify-between px-4 py-2 ${headerFooter.headerBorder ? "border-b" : ""}`}
        style={{
          borderColor: colorTheme.mutedTextColor,
          height: heightMap[headerFooter.headerHeight],
          borderBottomWidth: headerFooter.headerBorder ? "1px" : "0",
          borderBottomStyle: "solid",
        }}
      >
        <div className="flex items-center gap-4">
          {branding.logo && headerFooter.headerStyle.includes("left") && (
            <img
              src={branding.logo || "/placeholder.svg"}
              alt="Company Logo"
              style={{ height: "32px", objectFit: "contain" }}
              crossOrigin="anonymous"
            />
          )}
          <div>
            <div
              style={{
                color: colorTheme.headingTextColor,
                fontWeight: "bold",
                fontSize: "14pt",
              }}
            >
              Portfolio Statement
            </div>
            <div
              style={{
                color: colorTheme.mutedTextColor,
                fontSize: "10pt",
              }}
            >
              As of March 31, 2024
            </div>
          </div>
        </div>
        {branding.logo && headerFooter.headerStyle.includes("center") && (
          <img
            src={branding.logo || "/placeholder.svg"}
            alt="Company Logo"
            style={{ height: "32px", objectFit: "contain" }}
            crossOrigin="anonymous"
          />
        )}
        {branding.logo && headerFooter.headerStyle.includes("right") && (
          <img
            src={branding.logo || "/placeholder.svg"}
            alt="Company Logo"
            style={{ height: "32px", objectFit: "contain" }}
            crossOrigin="anonymous"
          />
        )}
      </div>
    )
  }

  const renderFooter = (pageNumber: number, totalPages: number) => {
    if (!headerFooter.showFooter) return null

    const formatPageNumber = () => {
      switch (pagination.format) {
        case "standard":
          return `${pageNumber}`
        case "of-total":
          return `Page ${pageNumber} of ${totalPages}`
        case "numeric":
          return `${pageNumber}`
        default:
          return pagination.customFormat
            .replace("{page}", pageNumber.toString())
            .replace("{total}", totalPages.toString())
      }
    }

    const heightMap = {
      small: "30px",
      medium: "40px",
      large: "50px",
    }

    return (
      <div
        className={`flex items-center justify-between px-4 py-2 ${headerFooter.footerBorder ? "border-t" : ""}`}
        style={{
          borderColor: colorTheme.mutedTextColor,
          height: heightMap[headerFooter.footerHeight],
          fontSize: "9pt",
          color: colorTheme.mutedTextColor,
          borderTopWidth: headerFooter.footerBorder ? "1px" : "0",
          borderTopStyle: "solid",
          position: "absolute",
          bottom: "0",
          left: "0",
          right: "0",
        }}
      >
        <div>Confidential</div>
        <div>{formatPageNumber()}</div>
        <div>Generated on {new Date().toLocaleDateString()}</div>
      </div>
    )
  }

  const renderTitlePage = () => {
    const titleSection = sections.find((s) => s.id === "title")
    const titleSettings = titleSection?.titlePageSettings

    if (!titleSection?.enabled || !layout.includeTitlePage) return null

    return (
      <div data-pdf-page style={getPageStyle()} className="relative bg-white">
        {/* Background Image */}
        {branding.titlePageBackground && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${branding.titlePageBackground})`,
              backgroundSize: titleSettings?.backgroundImageSize || "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              opacity: (titleSettings?.backgroundImageOpacity || 50) / 100,
              zIndex: 1,
            }}
          />
        )}

        {/* Content */}
        <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column" }}>
          {renderHeader()}

          <div style={{ flex: 1, position: "relative", ...getMarginStyle() }}>
            {/* Main Title */}
            <div
              style={{
                position: "absolute",
                left: `${titleSettings?.reportTitlePosition.x || 50}px`,
                top: `${titleSettings?.reportTitlePosition.y || 200}px`,
                width: `${titleSettings?.reportTitlePosition.width || 400}px`,
                height: `${titleSettings?.reportTitlePosition.height || 80}px`,
                fontSize: `${titleSettings?.reportTitleStyle.fontSize || 32}pt`,
                fontWeight: titleSettings?.reportTitleStyle.fontWeight || "bold",
                color: titleSettings?.reportTitleStyle.color || colorTheme.headingTextColor,
                textAlign: titleSettings?.reportTitleStyle.textAlign || "center",
                display: "flex",
                alignItems: "center",
                justifyContent: titleSettings?.reportTitleStyle.textAlign || "center",
                zIndex: 3,
              }}
            >
              Portfolio Performance Report
            </div>

            {/* Custom Elements */}
            {titleSettings?.customElements?.map((element) => (
              <div
                key={element.id}
                style={{
                  position: "absolute",
                  left: `${element.position.x}px`,
                  top: `${element.position.y}px`,
                  width: `${element.position.width}px`,
                  height: `${element.position.height}px`,
                  fontSize: `${element.style.fontSize}pt`,
                  fontWeight: element.style.fontWeight,
                  color: element.style.color,
                  textAlign: element.style.textAlign,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: element.style.textAlign,
                  zIndex: 3,
                }}
              >
                {element.content}
              </div>
            ))}
          </div>

          {renderFooter(1, enabledSections.length)}
        </div>
      </div>
    )
  }

  const renderSectionPage = (section: (typeof sections)[0], pageNumber: number) => {
    const indexSettings = section.id === "index" ? section.indexPageSettings : undefined

    return (
      <div key={section.id} data-pdf-page style={getPageStyle()} className="relative bg-white">
        <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
          {renderHeader()}

          <div style={{ flex: 1, position: "relative", ...getMarginStyle() }}>
            {/* Section Title */}
            <div
              style={{
                fontSize: `${branding.headingSizes.h1.size}pt`,
                fontWeight: branding.headingSizes.h1.weight,
                color: colorTheme.headingTextColor,
                fontFamily: branding.headingFont,
                marginBottom: "16px",
              }}
            >
              {section.name}
            </div>

            {/* Section Divider */}
            {layout.sectionDividers === "line" && (
              <div
                style={{
                  height: "1px",
                  backgroundColor: colorTheme.mutedTextColor,
                  borderStyle: layout.dividerStyle || "solid",
                  marginBottom: "24px",
                }}
              />
            )}

            {/* Section Content */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {section.id === "index" && (
                <>
                  {/* Background Image */}
                  {indexSettings?.backgroundImage && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: `url(${indexSettings.backgroundImage})`,
                        backgroundSize: indexSettings.backgroundImageSize || "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        opacity: (indexSettings.backgroundImageOpacity || 0) / 100,
                        zIndex: 0,
                      }}
                    />
                  )}

                  {/* Layout Image */}
                  {indexSettings?.layoutImage && indexSettings?.layoutStyle !== "text-only" && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        [indexSettings.layoutStyle === "image-left" ? "left" : "right"]: 0,
                        width: "50%",
                        height: "100%",
                        backgroundImage: `url(${indexSettings.layoutImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        opacity: (indexSettings.layoutImageOpacity || 100) / 100,
                        zIndex: 1,
                      }}
                    />
                  )}

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      position: "relative",
                      zIndex: 2,
                      marginLeft: indexSettings?.layoutStyle === "image-left" ? "50%" : "0",
                      marginRight: indexSettings?.layoutStyle === "image-right" ? "50%" : "0",
                      padding: indexSettings?.layoutStyle !== "text-only" ? "0 20px" : "0",
                    }}
                  >
                    {indexSettings?.tableEntries
                      ?.filter((entry) => entry.enabled)
                      .map((entry) => (
                        <div
                          key={entry.id}
                          className="flex justify-between"
                          style={{
                            marginBottom: `${indexSettings?.contentStyle.spacing || 8}px`,
                            paddingLeft: `${(entry.level - 1) * 20}px`,
                            fontSize: `${indexSettings?.contentStyle.fontSize || 14}px`,
                            fontWeight: indexSettings?.contentStyle.fontWeight || "normal",
                            color: indexSettings?.contentStyle.color || colorTheme.bodyTextColor,
                            lineHeight: indexSettings?.contentStyle.lineHeight || "1.8",
                          }}
                        >
                          <div className="flex-1">{entry.title}</div>
                          <div>{entry.pageNumber}</div>
                        </div>
                      ))}
                  </div>
                </>
              )}

              {section.id === "summary" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div
                    style={{
                      padding: "16px",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      backgroundColor: "#ffffff",
                    }}
                  >
                    <div
                      style={{
                        color: colorTheme.headingTextColor,
                        fontWeight: "bold",
                        marginBottom: "8px",
                      }}
                    >
                      Portfolio Value
                    </div>
                    <div
                      style={{
                        fontSize: "24pt",
                        color: colorTheme.primaryColor,
                        fontWeight: "bold",
                      }}
                    >
                      $2,456,789
                    </div>
                    <div
                      style={{
                        color: colorTheme.positiveValueColor,
                        fontSize: "12pt",
                      }}
                    >
                      +8.5% YTD
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "16px",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      backgroundColor: "#ffffff",
                    }}
                  >
                    <div
                      style={{
                        color: colorTheme.headingTextColor,
                        fontWeight: "bold",
                        marginBottom: "8px",
                      }}
                    >
                      Total Return
                    </div>
                    <div
                      style={{
                        fontSize: "24pt",
                        color: colorTheme.primaryColor,
                        fontWeight: "bold",
                      }}
                    >
                      +12.3%
                    </div>
                    <div
                      style={{
                        color: colorTheme.mutedTextColor,
                        fontSize: "12pt",
                      }}
                    >
                      Since Inception
                    </div>
                  </div>
                </div>
              )}

              {section.id === "allocations" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ color: colorTheme.headingTextColor, fontWeight: "bold" }}>Asset Allocation</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>Equities</span>
                      <span
                        style={{
                          backgroundColor: colorTheme.primaryColor,
                          color: "white",
                          padding: "4px 8px",
                          borderRadius: "4px",
                          fontSize: "12pt",
                        }}
                      >
                        65%
                      </span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>Fixed Income</span>
                      <span
                        style={{
                          backgroundColor: colorTheme.secondaryColor,
                          color: "white",
                          padding: "4px 8px",
                          borderRadius: "4px",
                          fontSize: "12pt",
                        }}
                      >
                        25%
                      </span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>Cash & Equivalents</span>
                      <span
                        style={{
                          backgroundColor: colorTheme.accentColor,
                          color: "white",
                          padding: "4px 8px",
                          borderRadius: "4px",
                          fontSize: "12pt",
                        }}
                      >
                        10%
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {section.id === "performance-overview" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ color: colorTheme.headingTextColor, fontWeight: "bold" }}>Performance Summary</div>
                  <div
                    style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", textAlign: "center" }}
                  >
                    <div>
                      <div style={{ color: colorTheme.mutedTextColor }}>1 Month</div>
                      <div style={{ color: colorTheme.positiveValueColor, fontWeight: "bold" }}>+2.1%</div>
                    </div>
                    <div>
                      <div style={{ color: colorTheme.mutedTextColor }}>3 Months</div>
                      <div style={{ color: colorTheme.positiveValueColor, fontWeight: "bold" }}>+5.8%</div>
                    </div>
                    <div>
                      <div style={{ color: colorTheme.mutedTextColor }}>1 Year</div>
                      <div style={{ color: colorTheme.positiveValueColor, fontWeight: "bold" }}>+12.3%</div>
                    </div>
                  </div>
                </div>
              )}

              {(section.id === "analytics" || section.id === "holding-positions" || section.id === "transactions") && (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ color: colorTheme.headingTextColor, fontWeight: "bold" }}>{section.name} Content</div>
                  <div style={{ color: colorTheme.mutedTextColor }}>
                    This section will contain detailed {section.name.toLowerCase()} information including charts,
                    tables, and analysis.
                  </div>
                </div>
              )}
            </div>
          </div>

          {renderFooter(pageNumber, enabledSections.length)}
        </div>
      </div>
    )
  }

  return (
    <div data-pdf-preview style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Title Page */}
      {layout.includeTitlePage && renderTitlePage()}

      {/* Section Pages */}
      {enabledSections.map((section, index) => {
        if (section.id === "title") return null
        return renderSectionPage(section, index + 1)
      })}
    </div>
  )
}
