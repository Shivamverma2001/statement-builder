"use client"

import { Card } from "@/components/ui/card"
import { useGlobalConfig } from "@/contexts/global-config-context"
import { PieChart, BarChart3, ArrowUp } from "lucide-react"

export function GlobalConfigPreview() {
  const { config } = useGlobalConfig()
  const { layout, branding, colorTheme, headerFooter, pagination } = config

  // Update the getPageStyle function to properly apply color theme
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
          backgroundBlendMode: "overlay",
          opacity: Number(branding.backgroundOpacity) / 100,
        }
      : {}

    return {
      width: `${width * scale}mm`,
      height: `${height * scale}mm`,
      padding: `${layout.margins}px`,
      backgroundColor: colorTheme.backgroundColor,
      margin: "0 auto",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      position: "relative" as const,
      overflow: "hidden" as const,
      ...backgroundStyles,
    }
  }

  // Update the getHeaderStyle function to properly apply header settings
  const getHeaderStyle = () => {
    if (!headerFooter.showHeader) return { display: "none" }

    let justifyContent = "flex-start"
    if (headerFooter.headerStyle === "logo-center") {
      justifyContent = "center"
    } else if (headerFooter.headerStyle === "logo-right") {
      justifyContent = "flex-end"
    }

    let height = "20px"
    if (headerFooter.headerHeight === "small") {
      height = "15px"
    } else if (headerFooter.headerHeight === "large") {
      height = "25px"
    }

    return {
      borderBottom: headerFooter.headerBorder ? `1px solid ${colorTheme.mutedTextColor}` : "none",
      height,
      display: "flex",
      alignItems: "center",
      justifyContent,
      padding: "2px 0",
      fontSize: "6px",
      color: colorTheme.bodyTextColor,
      fontFamily: branding.bodyFont,
    }
  }

  // Update the getFooterStyle function to properly apply footer settings
  const getFooterStyle = () => {
    if (!headerFooter.showFooter) return { display: "none" }

    let height = "20px"
    if (headerFooter.footerHeight === "small") {
      height = "15px"
    } else if (headerFooter.footerHeight === "large") {
      height = "25px"
    }

    return {
      borderTop: headerFooter.footerBorder ? `1px solid ${colorTheme.mutedTextColor}` : "none",
      height,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2px 0",
      fontSize: "6px",
      position: "absolute" as const,
      bottom: `${layout.margins}px`,
      left: `${layout.margins}px`,
      right: `${layout.margins}px`,
      color: colorTheme.bodyTextColor,
      fontFamily: branding.bodyFont,
    }
  }

  // Update the getPageNumberText function to properly format page numbers
  const getPageNumberText = () => {
    switch (pagination.format) {
      case "standard":
        return "Page 1"
      case "of-total":
        return "Page 1 of 10"
      case "numeric":
        return "1"
      default:
        return pagination.customFormat.replace("{page}", "1").replace("{total}", "10")
    }
  }

  // Update the getPageNumberStyle function to properly align page numbers
  const getPageNumberStyle = () => {
    let justifyContent = "center"

    switch (pagination.position) {
      case "footer-left":
        justifyContent = "flex-start"
        break
      case "footer-center":
        justifyContent = "center"
        break
      case "footer-right":
        justifyContent = "flex-end"
        break
    }

    return {
      justifyContent,
      width: "100%",
      display: "flex",
      alignItems: "center",
    }
  }

  const getSectionDividerStyle = () => {
    return {
      marginBottom: "8px",
    }
  }

  return (
    <Card className="overflow-hidden p-4">
      <div style={getPageStyle()} className="rounded-lg border">
        {/* Header */}
        <div style={getHeaderStyle()}>
          {headerFooter.headerStyle === "logo-left" && (
            <>
              {branding.logo ? (
                <img
                  src={branding.logo || "/placeholder.svg"}
                  alt="Company Logo"
                  className="h-3 w-auto object-contain"
                />
              ) : (
                <div className="h-3 w-3 rounded-sm bg-muted"></div>
              )}
              <div className="ml-auto h-2 w-12 rounded-sm bg-muted"></div>
            </>
          )}
          {headerFooter.headerStyle === "logo-center" && (
            <>
              {branding.logo ? (
                <img
                  src={branding.logo || "/placeholder.svg"}
                  alt="Company Logo"
                  className="h-3 w-auto object-contain"
                />
              ) : (
                <div className="h-3 w-3 rounded-sm bg-muted"></div>
              )}
            </>
          )}
          {headerFooter.headerStyle === "logo-right" && (
            <>
              <div className="mr-auto h-2 w-12 rounded-sm bg-muted"></div>
              {branding.logo ? (
                <img
                  src={branding.logo || "/placeholder.svg"}
                  alt="Company Logo"
                  className="h-3 w-auto object-contain"
                />
              ) : (
                <div className="h-3 w-3 rounded-sm bg-muted"></div>
              )}
            </>
          )}
        </div>

        {/* Content */}
        <div className="space-y-1">
          <div className="space-y-1 border-b pb-2" style={getSectionDividerStyle()}>
            <h2
              className="text-xs font-bold"
              style={{
                fontFamily: branding.headingFont,
                color: colorTheme.headingTextColor,
                fontSize: `${Number.parseInt(branding.headingSizes.h1.size) / 3}px`,
                fontWeight: branding.headingSizes.h1.weight,
              }}
            >
              Quarterly Portfolio Performance
            </h2>
            <p
              className="text-[6px]"
              style={{
                fontFamily: branding.bodyFont,
                color: colorTheme.mutedTextColor,
                fontSize: `${Number.parseInt(branding.bodyTextSize.size) / 3}px`,
                fontWeight: branding.bodyTextSize.weight,
              }}
            >
              Q1 2024 | John Doe | Account #12345
            </p>
          </div>

          {/* Portfolio Summary Section */}
          <div className="space-y-1" style={getSectionDividerStyle()}>
            <h3
              className="text-[8px] font-medium"
              style={{
                fontFamily: branding.headingFont,
                color: colorTheme.headingTextColor,
                fontSize: `${Number.parseInt(branding.headingSizes.h2.size) / 3}px`,
                fontWeight: branding.headingSizes.h2.weight,
              }}
            >
              Portfolio Summary
            </h3>

            <div className={`grid gap-1 ${layout.columnLayout === "single" ? "grid-cols-1" : "grid-cols-3"}`}>
              <div className="rounded border p-1">
                <div
                  className="text-[6px] font-medium text-muted-foreground"
                  style={{
                    fontFamily: branding.headingFont,
                    color: colorTheme.mutedTextColor,
                  }}
                >
                  Portfolio Value
                </div>
                <div
                  className="text-[8px] font-bold"
                  style={{
                    fontFamily: branding.bodyFont,
                    color: colorTheme.bodyTextColor,
                  }}
                >
                  $19.91M
                </div>
                <div className="flex items-center text-[4px]">
                  <ArrowUp className="mr-0.5 h-1 w-1" style={{ color: colorTheme.positiveValueColor }} />
                  <span style={{ color: colorTheme.positiveValueColor }}>+3.1%</span>
                </div>
              </div>

              {layout.columnLayout !== "single" && (
                <>
                  <div className="rounded border p-1">
                    <div
                      className="text-[6px] font-medium text-muted-foreground"
                      style={{
                        fontFamily: branding.headingFont,
                        color: colorTheme.mutedTextColor,
                      }}
                    >
                      Time Weighted Return
                    </div>
                    <div
                      className="text-[8px] font-bold"
                      style={{
                        fontFamily: branding.bodyFont,
                        color: colorTheme.bodyTextColor,
                      }}
                    >
                      +3.25%
                    </div>
                    <div className="flex items-center text-[4px]">
                      <ArrowUp className="mr-0.5 h-1 w-1" style={{ color: colorTheme.positiveValueColor }} />
                      <span style={{ color: colorTheme.positiveValueColor }}>+1.2%</span>
                    </div>
                  </div>

                  <div className="rounded border p-1">
                    <div
                      className="text-[6px] font-medium text-muted-foreground"
                      style={{
                        fontFamily: branding.headingFont,
                        color: colorTheme.mutedTextColor,
                      }}
                    >
                      Money Weighted Return
                    </div>
                    <div
                      className="text-[8px] font-bold"
                      style={{
                        fontFamily: branding.bodyFont,
                        color: colorTheme.bodyTextColor,
                      }}
                    >
                      +8.83%
                    </div>
                    <div className="flex items-center text-[4px]">
                      <ArrowUp className="mr-0.5 h-1 w-1" style={{ color: colorTheme.positiveValueColor }} />
                      <span style={{ color: colorTheme.positiveValueColor }}>+2.4%</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Asset Allocation Section */}
          <div className="space-y-1" style={getSectionDividerStyle()}>
            <h3
              className="text-[8px] font-medium"
              style={{
                fontFamily: branding.headingFont,
                color: colorTheme.headingTextColor,
                fontSize: `${Number.parseInt(branding.headingSizes.h2.size) / 3}px`,
                fontWeight: branding.headingSizes.h2.weight,
              }}
            >
              Asset Allocation
            </h3>

            <div className={`grid gap-1 ${layout.columnLayout === "single" ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="rounded border p-1">
                <div
                  className="text-[6px] font-medium"
                  style={{
                    fontFamily: branding.headingFont,
                    color: colorTheme.headingTextColor,
                  }}
                >
                  Asset Class Distribution
                </div>
                <div className="flex justify-center py-1">
                  <div className="relative h-12 w-12">
                    <PieChart
                      className="h-full w-full text-muted-foreground opacity-10"
                      style={{ color: colorTheme.primaryColor }}
                    />
                  </div>
                </div>
              </div>

              {layout.columnLayout !== "single" && (
                <div className="rounded border p-1">
                  <div
                    className="text-[6px] font-medium"
                    style={{
                      fontFamily: branding.headingFont,
                      color: colorTheme.headingTextColor,
                    }}
                  >
                    Asset Class Breakdown
                  </div>
                  <div className="space-y-1 py-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div
                          className="mr-1 h-1 w-1 rounded-full"
                          style={{ backgroundColor: colorTheme.primaryColor }}
                        ></div>
                        <span className="text-[5px]" style={{ fontFamily: branding.bodyFont }}>
                          Equities
                        </span>
                      </div>
                      <span className="text-[5px] font-medium" style={{ fontFamily: branding.bodyFont }}>
                        78.69%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="mr-1 h-1 w-1 rounded-full bg-green-500"></div>
                        <span className="text-[5px]" style={{ fontFamily: branding.bodyFont }}>
                          Fixed Income
                        </span>
                      </div>
                      <span className="text-[5px] font-medium" style={{ fontFamily: branding.bodyFont }}>
                        22.02%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="mr-1 h-1 w-1 rounded-full bg-yellow-500"></div>
                        <span className="text-[5px]" style={{ fontFamily: branding.bodyFont }}>
                          Cash
                        </span>
                      </div>
                      <span className="text-[5px] font-medium" style={{ fontFamily: branding.bodyFont }}>
                        2.84%
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Performance Analysis Section */}
          <div className="space-y-1" style={getSectionDividerStyle()}>
            <h3
              className="text-[8px] font-medium"
              style={{
                fontFamily: branding.headingFont,
                color: colorTheme.headingTextColor,
                fontSize: `${Number.parseInt(branding.headingSizes.h2.size) / 3}px`,
                fontWeight: branding.headingSizes.h2.weight,
              }}
            >
              Performance Analysis
            </h3>

            <div className="rounded border p-1">
              <div
                className="text-[6px] font-medium"
                style={{
                  fontFamily: branding.headingFont,
                  color: colorTheme.headingTextColor,
                }}
              >
                Historical Performance
              </div>
              <div className="flex h-10 items-center justify-center">
                <BarChart3
                  className="h-full w-full text-muted-foreground opacity-10"
                  style={{ color: colorTheme.primaryColor }}
                />
              </div>
            </div>
          </div>

          {/* Table Example */}
          <div className="space-y-1" style={getSectionDividerStyle()}>
            <h3
              className="text-[8px] font-medium"
              style={{
                fontFamily: branding.headingFont,
                color: colorTheme.headingTextColor,
                fontSize: `${Number.parseInt(branding.headingSizes.h2.size) / 3}px`,
                fontWeight: branding.headingSizes.h2.weight,
              }}
            >
              Investment Holdings
            </h3>

            <div className="rounded border p-1">
              <div
                className="text-[6px] font-medium"
                style={{
                  fontFamily: branding.headingFont,
                  color: colorTheme.headingTextColor,
                }}
              >
                Top Holdings
              </div>

              <div className="overflow-x-auto">
                <table
                  className={`w-full table-auto ${colorTheme.tableBorders ? "border-collapse" : ""}`}
                  style={{
                    fontSize: "5px",
                    border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                  }}
                >
                  <thead>
                    <tr
                      className={`${colorTheme.tableBorders ? "border-b" : ""}`}
                      style={{
                        textAlign: colorTheme.tableHeaderAlignment as any,
                        fontFamily: branding.headingFont,
                        color: colorTheme.mutedTextColor,
                        backgroundColor: colorTheme.tableHeaderBg ? colorTheme.accentColor + "20" : "transparent",
                        borderBottom: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                      }}
                    >
                      <th
                        className="p-0.5"
                        style={{
                          textAlign: colorTheme.tableHeaderAlignment as any,
                          border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                        }}
                      >
                        Security
                      </th>
                      <th
                        className="p-0.5"
                        style={{
                          textAlign: colorTheme.tableHeaderAlignment as any,
                          border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                        }}
                      >
                        Quantity
                      </th>
                      <th
                        className="p-0.5"
                        style={{
                          textAlign: colorTheme.tableHeaderAlignment as any,
                          border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                        }}
                      >
                        Price
                      </th>
                      <th
                        className="p-0.5"
                        style={{
                          textAlign: colorTheme.numericValueAlignment as any,
                          border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                        }}
                      >
                        Value
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "Apple Inc.", quantity: "1,500", price: "$175.34", value: "$263,010" },
                      { name: "Microsoft Corp.", quantity: "950", price: "$325.76", value: "$309,472" },
                      { name: "Tesla Inc.", quantity: "200", price: "$248.50", value: "$49,700" },
                    ].map((holding, i) => (
                      <tr
                        key={i}
                        className={`${colorTheme.tableBorders ? "border-b" : ""}`}
                        style={{
                          fontFamily: branding.bodyFont,
                          color: colorTheme.bodyTextColor,
                          backgroundColor:
                            colorTheme.tableStyle === "striped" && i % 2 === 1
                              ? colorTheme.mutedTextColor + "10"
                              : "transparent",
                          borderBottom:
                            colorTheme.tableBorders && colorTheme.tableStyle === "bordered"
                              ? `1px solid ${colorTheme.mutedTextColor}`
                              : colorTheme.tableStyle === "minimal" && i === 0
                                ? `1px solid ${colorTheme.mutedTextColor}`
                                : "none",
                        }}
                      >
                        <td
                          className="p-0.5"
                          style={{
                            border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                          }}
                        >
                          {holding.name}
                        </td>
                        <td
                          className="p-0.5"
                          style={{
                            border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                          }}
                        >
                          {holding.quantity}
                        </td>
                        <td
                          className="p-0.5"
                          style={{
                            border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                          }}
                        >
                          {holding.price}
                        </td>
                        <td
                          className="p-0.5"
                          style={{
                            textAlign: colorTheme.numericValueAlignment as any,
                            border: colorTheme.tableBorders ? `1px solid ${colorTheme.mutedTextColor}` : "none",
                          }}
                        >
                          {holding.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={getFooterStyle()}>
          <div style={getPageNumberStyle()} className="flex w-full items-center">
            <span style={{ fontFamily: branding.bodyFont }}>{getPageNumberText()}</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
