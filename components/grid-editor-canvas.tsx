"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PieChart, BarChart3, LineChart, Table, Text, ImageIcon, FileText, Layout, Gauge, Plus } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useGlobalConfig } from "@/contexts/global-config-context"

interface EditorCanvasProps {
  selectedComponent: string | null
}

export function GridEditorCanvas({ selectedComponent }: EditorCanvasProps) {
  const { config } = useGlobalConfig()
  const { layout, branding, colorTheme } = config

  const [activeSection, setActiveSection] = useState("summary")
  const [gridSize, setGridSize] = useState("4x4")
  const [components, setComponents] = useState<
    Array<{ id: string; type: string; position: { row: number; col: number; rowSpan: number; colSpan: number } }>
  >([])

  useEffect(() => {
    if (selectedComponent) {
      // Find an empty cell in the grid
      const newPosition = findEmptyCell()

      setComponents([
        ...components,
        {
          id: `${selectedComponent}-${Date.now()}`,
          type: selectedComponent,
          position: {
            row: newPosition.row,
            col: newPosition.col,
            rowSpan: 1,
            colSpan: 1,
          },
        },
      ])
    }
  }, [selectedComponent])

  const findEmptyCell = () => {
    // Simple algorithm to find an empty cell
    // In a real app, this would be more sophisticated
    const rows = Number.parseInt(gridSize.split("x")[0])
    const cols = Number.parseInt(gridSize.split("x")[1])

    // Check each cell
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const isCellOccupied = components.some(
          (comp) =>
            comp.position.row <= row &&
            row < comp.position.row + comp.position.rowSpan &&
            comp.position.col <= col &&
            col < comp.position.col + comp.position.colSpan,
        )

        if (!isCellOccupied) {
          return { row, col }
        }
      }
    }

    // If all cells are occupied, return the first cell
    return { row: 0, col: 0 }
  }

  const getComponentIcon = (type: string) => {
    switch (type) {
      case "pie-chart":
        return <PieChart className="h-6 w-6" />
      case "bar-chart":
      case "scatter-chart":
        return <BarChart3 className="h-6 w-6" />
      case "line-chart":
      case "area-chart":
        return <LineChart className="h-6 w-6" />
      case "gauge-chart":
        return <Gauge className="h-6 w-6" />
      case "holdings-table":
      case "performance-table":
      case "transactions-table":
      case "allocation-table":
      case "benchmark-table":
      case "risk-metrics-table":
        return <Table className="h-6 w-6" />
      case "kpi-card":
      case "performance-metric":
      case "allocation-percentage":
      case "risk-indicator":
      case "return-metric":
        return <Gauge className="h-6 w-6" />
      case "portfolio-value-net":
        return <Gauge className="h-6 w-6" />
      case "text-block":
        return <Text className="h-6 w-6" />
      case "image":
        return <ImageIcon className="h-6 w-6" />
      case "document":
        return <FileText className="h-6 w-6" />
      case "section":
      case "column":
      case "row":
      case "grid":
      case "spacer":
        return <Layout className="h-6 w-6" />
      default:
        return null
    }
  }

  const getComponentPreview = (type: string) => {
    switch (type) {
      case "pie-chart":
        return (
          <div className="flex h-full w-full flex-col items-center justify-center rounded border border-dashed p-4">
            <div className="text-center">
              <PieChart
                className="mx-auto h-12 w-12 text-muted-foreground"
                style={{ color: colorTheme.primaryColor }}
              />
              <p
                className="mt-2 text-sm font-medium"
                style={{
                  fontFamily: branding.headingFont,
                  color: colorTheme.headingTextColor,
                }}
              >
                Pie Chart
              </p>
              <p
                className="text-xs"
                style={{
                  fontFamily: branding.bodyFont,
                  color: colorTheme.mutedTextColor,
                }}
              >
                Asset Allocation
              </p>
            </div>
          </div>
        )
      case "bar-chart":
        return (
          <div className="flex h-full w-full flex-col items-center justify-center rounded border border-dashed p-4">
            <div className="text-center">
              <BarChart3
                className="mx-auto h-12 w-12 text-muted-foreground"
                style={{ color: colorTheme.primaryColor }}
              />
              <p
                className="mt-2 text-sm font-medium"
                style={{
                  fontFamily: branding.headingFont,
                  color: colorTheme.headingTextColor,
                }}
              >
                Bar Chart
              </p>
              <p
                className="text-xs"
                style={{
                  fontFamily: branding.bodyFont,
                  color: colorTheme.mutedTextColor,
                }}
              >
                Performance Comparison
              </p>
            </div>
          </div>
        )
      case "line-chart":
        return (
          <div className="flex h-full w-full flex-col items-center justify-center rounded border border-dashed p-4">
            <div className="text-center">
              <LineChart
                className="mx-auto h-12 w-12 text-muted-foreground"
                style={{ color: colorTheme.primaryColor }}
              />
              <p
                className="mt-2 text-sm font-medium"
                style={{
                  fontFamily: branding.headingFont,
                  color: colorTheme.headingTextColor,
                }}
              >
                Line Chart
              </p>
              <p
                className="text-xs"
                style={{
                  fontFamily: branding.bodyFont,
                  color: colorTheme.mutedTextColor,
                }}
              >
                Historical Performance
              </p>
            </div>
          </div>
        )
      case "kpi-card":
        return (
          <div className="flex h-full w-full flex-col items-center justify-center rounded border border-dashed p-4">
            <div className="text-center">
              <Gauge className="mx-auto h-12 w-12 text-muted-foreground" style={{ color: colorTheme.primaryColor }} />
              <p
                className="mt-2 text-sm font-medium"
                style={{
                  fontFamily: branding.headingFont,
                  color: colorTheme.headingTextColor,
                }}
              >
                KPI Card
              </p>
              <p
                className="text-xs"
                style={{
                  fontFamily: branding.bodyFont,
                  color: colorTheme.positiveValueColor,
                }}
              >
                $1,234,567
              </p>
            </div>
          </div>
        )
      case "portfolio-value-net":
        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-900">Portfolio Value (Net)</p>
              <span className="text-gray-400">$</span>
            </div>
            <p className="mt-2 text-3xl font-bold text-gray-900">$19.91M</p>
          </div>
        )
      case "performance-metric":
        return (
          <div className="flex h-full w-full flex-col items-center justify-center rounded border border-dashed p-4">
            <div className="text-center">
              <Gauge className="mx-auto h-12 w-12 text-muted-foreground" style={{ color: colorTheme.primaryColor }} />
              <p
                className="mt-2 text-sm font-medium"
                style={{
                  fontFamily: branding.headingFont,
                  color: colorTheme.headingTextColor,
                }}
              >
                Performance
              </p>
              <p
                className="text-xs"
                style={{
                  fontFamily: branding.bodyFont,
                  color: colorTheme.positiveValueColor,
                }}
              >
                +12.34%
              </p>
            </div>
          </div>
        )
      case "holdings-table":
        return (
          <div className="flex h-full w-full flex-col rounded border border-dashed p-4">
            <p
              className="mb-2 text-sm font-medium"
              style={{
                fontFamily: branding.headingFont,
                color: colorTheme.headingTextColor,
              }}
            >
              Holdings Table
            </p>
            <div className="space-y-2 overflow-hidden">
              <div
                className={`grid grid-cols-4 gap-2 rounded ${colorTheme.tableHeaderBg ? "bg-muted" : ""} p-2 text-xs font-medium`}
                style={{
                  textAlign: colorTheme.tableHeaderAlignment as any,
                  borderBottom: colorTheme.tableBorders ? "1px solid #e2e8f0" : "none",
                  fontFamily: branding.headingFont,
                }}
              >
                <div>Security</div>
                <div>Quantity</div>
                <div>Price</div>
                <div style={{ textAlign: colorTheme.numericValueAlignment as any }}>Value</div>
              </div>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`grid grid-cols-4 gap-2 rounded p-2 text-xs ${
                    colorTheme.tableStyle === "striped" && i % 2 === 0 ? "bg-muted/50" : ""
                  }`}
                  style={{
                    borderBottom: colorTheme.tableStyle === "bordered" ? "1px solid #e2e8f0" : "none",
                    fontFamily: branding.bodyFont,
                    color: colorTheme.bodyTextColor,
                  }}
                >
                  <div>Security {i}</div>
                  <div>100</div>
                  <div>$50.00</div>
                  <div style={{ textAlign: colorTheme.numericValueAlignment as any }}>$5,000.00</div>
                </div>
              ))}
            </div>
          </div>
        )
      case "text-block":
        return (
          <div className="flex h-full w-full flex-col rounded border border-dashed p-4">
            <p
              className="text-sm font-medium"
              style={{
                fontFamily: branding.headingFont,
                color: colorTheme.headingTextColor,
              }}
            >
              Text Block
            </p>
            <p
              className="mt-2 text-xs"
              style={{
                fontFamily: branding.bodyFont,
                color: colorTheme.bodyTextColor,
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
            </p>
          </div>
        )
      default:
        return (
          <div className="flex h-full w-full flex-col items-center justify-center rounded border border-dashed">
            <div className="text-center">
              {getComponentIcon(type)}
              <p className="mt-2 text-xs" style={{ fontFamily: branding.bodyFont }}>
                {type}
              </p>
            </div>
          </div>
        )
    }
  }

  const sections = [
    { id: "header", name: "Header" },
    { id: "summary", name: "Portfolio Summary" },
    { id: "performance", name: "Performance Analysis" },
    { id: "allocation", name: "Asset Allocation" },
    { id: "holdings", name: "Investment Holdings" },
    { id: "risk", name: "Risk Analysis" },
    { id: "transactions", name: "Transactions" },
    { id: "footer", name: "Footer" },
  ]

  const getGridCells = () => {
    const [rows, cols] = gridSize.split("x").map(Number)
    const cells = []

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        // Check if this cell is the top-left of a component
        const component = components.find((comp) => comp.position.row === row && comp.position.col === col)

        if (component) {
          cells.push(
            <div
              key={`${row}-${col}`}
              className="relative"
              style={{
                gridRow: `span ${component.position.rowSpan}`,
                gridColumn: `span ${component.position.colSpan}`,
              }}
            >
              {getComponentPreview(component.type)}
            </div>,
          )
        } else {
          // Check if this cell is part of a component
          const isPartOfComponent = components.some(
            (comp) =>
              comp.position.row <= row &&
              row < comp.position.row + comp.position.rowSpan &&
              comp.position.col <= col &&
              col < comp.position.col + comp.position.colSpan,
          )

          if (!isPartOfComponent) {
            cells.push(
              <div
                key={`${row}-${col}`}
                className="flex h-full w-full items-center justify-center rounded border border-dashed border-gray-200 p-2"
              >
                <Button variant="ghost" size="sm" className="h-full w-full rounded-sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>,
            )
          }
        }
      }
    }

    return cells
  }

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
    const scale = 0.8

    // Add background image if available
    const backgroundStyles =
      branding.titlePageBackground && activeSection === "header"
        ? {
            backgroundImage: `url(${branding.titlePageBackground})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundBlendMode: "overlay",
            backgroundOpacity: Number(branding.backgroundOpacity) / 100,
          }
        : {}

    return {
      width: `${width * scale}mm`,
      height: `${height * scale}mm`,
      padding: `${layout.margins}px`,
      backgroundColor: colorTheme.backgroundColor,
      margin: "0 auto",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      ...backgroundStyles,
    }
  }

  // Apply section divider styles
  const getSectionDividerStyle = () => {
    if (layout.sectionDividers === "none") {
      return {}
    }

    if (layout.sectionDividers === "line") {
      return {
        borderBottom: `1px ${layout.dividerStyle} rgba(0,0,0,0.1)`,
        marginBottom: "1rem",
        paddingBottom: "1rem",
      }
    }

    if (layout.sectionDividers === "space") {
      return {
        marginBottom: "2rem",
        paddingBottom: "1rem",
      }
    }

    return {}
  }

  // Add a header component to the template preview
  const renderHeader = () => {
    if (!config.headerFooter.showHeader) return null

    const headerStyle = {
      borderBottom: config.headerFooter.headerBorder ? "1px solid rgba(0,0,0,0.1)" : "none",
      height:
        config.headerFooter.headerHeight === "small"
          ? "30px"
          : config.headerFooter.headerHeight === "medium"
            ? "40px"
            : "50px",
      display: "flex",
      alignItems: "center",
      justifyContent:
        config.headerFooter.headerStyle === "logo-left"
          ? "flex-start"
          : config.headerFooter.headerStyle === "logo-center"
            ? "center"
            : "flex-end",
      padding: "4px 0",
      marginBottom: "10px",
    }

    return (
      <div style={headerStyle}>
        {config.headerFooter.headerStyle === "logo-left" && (
          <>
            {branding.logo ? (
              <img
                src={branding.logo || "/placeholder.svg"}
                alt="Company Logo"
                className="h-full w-auto object-contain"
              />
            ) : (
              <div className="h-6 w-12 rounded-sm bg-muted"></div>
            )}
            <div className="ml-auto h-4 w-24 rounded-sm bg-muted"></div>
          </>
        )}
        {config.headerFooter.headerStyle === "logo-center" && (
          <>
            {branding.logo ? (
              <img
                src={branding.logo || "/placeholder.svg"}
                alt="Company Logo"
                className="h-full w-auto object-contain"
              />
            ) : (
              <div className="h-6 w-12 rounded-sm bg-muted"></div>
            )}
          </>
        )}
        {config.headerFooter.headerStyle === "logo-right" && (
          <>
            <div className="mr-auto h-4 w-24 rounded-sm bg-muted"></div>
            {branding.logo ? (
              <img
                src={branding.logo || "/placeholder.svg"}
                alt="Company Logo"
                className="h-full w-auto object-contain"
              />
            ) : (
              <div className="h-6 w-12 rounded-sm bg-muted"></div>
            )}
          </>
        )}
      </div>
    )
  }

  // Update the return statement to include the header
  return (
    <div className="h-full w-full">
      <Card className="h-full overflow-auto p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm">Grid:</span>
            <Select value={gridSize} onValueChange={setGridSize}>
              <SelectTrigger className="w-20">
                <SelectValue placeholder="Grid" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2x2">2×2</SelectItem>
                <SelectItem value="2x3">2×3</SelectItem>
                <SelectItem value="3x3">3×3</SelectItem>
                <SelectItem value="4x4">4×4</SelectItem>
                <SelectItem value="4x6">4×6</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div style={getPageStyle()} className="rounded-lg border border-dashed">
          {renderHeader()}

          <div className="space-y-2 border-b pb-4" style={getSectionDividerStyle()}>
            <h2
              className="text-xl font-bold"
              style={{
                fontFamily: branding.headingFont,
                color: colorTheme.headingTextColor,
                fontSize: `${branding.headingSizes.h1.size}px`,
                fontWeight: branding.headingSizes.h1.weight,
              }}
            >
              Quarterly Portfolio Performance
            </h2>
            <p
              className="text-sm"
              style={{
                fontFamily: branding.bodyFont,
                color: colorTheme.mutedTextColor,
                fontSize: `${branding.bodyTextSize.size}px`,
                fontWeight: branding.bodyTextSize.weight,
              }}
            >
              Q1 2024 | John Doe | Account #12345
            </p>
          </div>

          <Tabs value={activeSection} onValueChange={setActiveSection} className="w-full">
            <TabsList className="grid w-full grid-cols-4 md:grid-cols-8">
              {sections.map((section) => (
                <TabsTrigger key={section.id} value={section.id} className="text-xs">
                  {section.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {sections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="mt-4">
                <div className="space-y-2">
                  <h3
                    className="text-lg font-medium"
                    style={{
                      fontFamily: branding.headingFont,
                      color: colorTheme.headingTextColor,
                      fontSize: `${branding.headingSizes.h2.size}px`,
                      fontWeight: branding.headingSizes.h2.weight,
                    }}
                  >
                    {section.name}
                  </h3>
                  <div
                    className="grid gap-4"
                    style={{
                      gridTemplateColumns: `repeat(${gridSize.split("x")[1]}, 1fr)`,
                      minHeight: "300px",
                    }}
                  >
                    {getGridCells()}
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </Card>
    </div>
  )
}
