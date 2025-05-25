"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  PieChart,
  BarChart3,
  LineChart,
  Table,
  Text,
  ImageIcon,
  FileText,
  Layout,
  Gauge,
  Plus,
  X,
  Copy,
  CornerRightDown,
  MoreHorizontal,
  TrendingUp,
  ToggleLeft,
  DollarSign,
  Wallet,
  TrendingDown,
  Trash2,
  Link2,
  Download,
  Info,
  Clock,
  ExternalLink,
  AreaChart,
  ChevronDown,
  PieChartIcon,
  CurrencyIcon as CurrencyDollar,
} from "lucide-react"
import { useGlobalConfig } from "@/contexts/global-config-context"
import { TitlePageCanvas } from "./title-page-canvas"
import { IndexPageCanvas } from "./index-page-canvas"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface SectionCanvasProps {
  sectionId: string
  selectedComponent: string | null
}

export function SectionCanvas({ sectionId, selectedComponent }: SectionCanvasProps) {
  const { config, addComponentToSection, updateComponentInSection, removeComponentFromSection } = useGlobalConfig()
  const { branding, colorTheme, headerFooter, pagination, layout } = config

  // For other sections, use the regular canvas (existing implementation)
  const canvasRef = useRef<HTMLDivElement>(null)
  const [activeComponent, setActiveComponent] = useState<string | null>(null)
  const isAddingComponentRef = useRef(false)
  const lastSelectedComponentRef = useRef<string | null>(null)
  const dragInfoRef = useRef({
    isDragging: false,
    isResizing: false,
    startX: 0,
    startY: 0,
    startWidth: 0,
    startHeight: 0,
    startComponentX: 0,
    startComponentY: 0,
    componentId: null as string | null,
  })

  // Track chart types for widgets
  const [widgetChartTypes, setWidgetChartTypes] = useState<Record<string, string>>({})

  // Find the current section
  const section = config.sections.find((s) => s.id === sectionId)
  const sectionType = section?.id || ""

  // Get section index for page numbering
  const sectionIndex = config.sections.findIndex((s) => s.id === sectionId) + 1
  const components = section?.components || []

  // Add component when selected from the library
  useEffect(() => {
    if (
      selectedComponent &&
      selectedComponent !== lastSelectedComponentRef.current &&
      canvasRef.current &&
      !isAddingComponentRef.current &&
      sectionType !== "title" &&
      sectionType !== "index"
    ) {
      isAddingComponentRef.current = true
      lastSelectedComponentRef.current = selectedComponent

      const contentArea = canvasRef.current.querySelector(".section-content-area") as HTMLElement

      if (contentArea) {
        const contentRect = contentArea.getBoundingClientRect()

        // Set default dimensions based on component type
        let defaultWidth = 200
        let defaultHeight = 200

        if (selectedComponent === "portfolio-value-net") {
          defaultWidth = 250
          defaultHeight = 120
        } else if (selectedComponent === "mwr" || selectedComponent === "twr") {
          defaultWidth = 200
          defaultHeight = 100
        } else if (
          selectedComponent === "portfolio-value-gross" ||
          selectedComponent === "income-received" ||
          selectedComponent === "absolute-return"
        ) {
          defaultWidth = 250
          defaultHeight = 100
        } else if (selectedComponent === "portfolio-overtime") {
          defaultWidth = 500
          defaultHeight = 300
        } else if (selectedComponent === "asset-allocation") {
          defaultWidth = 400
          defaultHeight = 350
        } else if (selectedComponent === "currency-distribution") {
          defaultWidth = 450
          defaultHeight = 400
        } else if (selectedComponent === "asset-class-distribution") {
          defaultWidth = 450
          defaultHeight = 400
        } else if (selectedComponent === "sub-asset-distribution") {
          defaultWidth = 450
          defaultHeight = 400
        }

        addComponentToSection(sectionId, {
          type: selectedComponent,
          position: {
            x: (contentRect.width - defaultWidth) / 2,
            y: (contentRect.height - defaultHeight) / 2,
            width: defaultWidth,
            height: defaultHeight,
          },
          properties: {},
        })
      }

      // Reset the ref after a short delay to allow for the next component
      setTimeout(() => {
        isAddingComponentRef.current = false
      }, 100)
    }
  }, [selectedComponent, sectionId, addComponentToSection, sectionType])

  // Handle mouse down for dragging
  const handleMouseDown = (e: React.MouseEvent, componentId: string, action: "drag" | "resize") => {
    e.preventDefault()
    e.stopPropagation()

    const component = components.find((c) => c.id === componentId)
    if (!component) return

    setActiveComponent(componentId)

    // Set up drag info
    dragInfoRef.current = {
      isDragging: action === "drag",
      isResizing: action === "resize",
      startX: e.clientX,
      startY: e.clientY,
      startWidth: component.position.width,
      startHeight: component.position.height,
      startComponentX: component.position.x,
      startComponentY: component.position.y,
      componentId,
    }

    // Add global event listeners
    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  // Handle mouse move for dragging and resizing
  const handleMouseMove = (e: MouseEvent) => {
    e.preventDefault()

    const {
      isDragging,
      isResizing,
      startX,
      startY,
      startWidth,
      startHeight,
      startComponentX,
      startComponentY,
      componentId,
    } = dragInfoRef.current

    if (!componentId || (!isDragging && !isResizing)) return

    const component = components.find((c) => c.id === componentId)
    if (!component) return

    const deltaX = e.clientX - startX
    const deltaY = e.clientY - startY

    if (isDragging) {
      // Update position for dragging
      updateComponentInSection(sectionId, componentId, {
        position: {
          ...component.position,
          x: Math.max(0, startComponentX + deltaX),
          y: Math.max(0, startComponentY + deltaY),
        },
      })
    } else if (isResizing) {
      // Update size for resizing
      updateComponentInSection(sectionId, componentId, {
        position: {
          ...component.position,
          width: Math.max(100, startWidth + deltaX),
          height: Math.max(100, startHeight + deltaY),
        },
      })
    }
  }

  // Handle mouse up to end dragging or resizing
  const handleMouseUp = () => {
    // Reset drag info
    dragInfoRef.current = {
      isDragging: false,
      isResizing: false,
      startX: 0,
      startY: 0,
      startWidth: 0,
      startHeight: 0,
      startComponentX: 0,
      startComponentY: 0,
      componentId: null,
    }

    // Remove global event listeners
    document.removeEventListener("mousemove", handleMouseMove)
    document.removeEventListener("mouseup", handleMouseUp)
  }

  const handleRemoveComponent = (componentId: string) => {
    removeComponentFromSection(sectionId, componentId)
    if (activeComponent === componentId) {
      setActiveComponent(null)
    }
  }

  const handleDuplicateComponent = (componentId: string) => {
    const component = components.find((c) => c.id === componentId)
    if (!component) return

    // Create a duplicate with a slight offset
    addComponentToSection(sectionId, {
      type: component.type,
      position: {
        x: component.position.x + 20,
        y: component.position.y + 20,
        width: component.position.width,
        height: component.position.height,
      },
      properties: { ...component.properties },
    })
  }

  const handleChartTypeChange = (componentId: string, chartType: string) => {
    setWidgetChartTypes((prev) => ({
      ...prev,
      [componentId]: chartType,
    }))
  }

  // If this is the title section, use the specialized title page canvas
  if (sectionType === "title") {
    return <TitlePageCanvas sectionId={sectionId} />
  }

  // If this is the index section, use the specialized index page canvas
  if (sectionType === "index") {
    return <IndexPageCanvas sectionId={sectionId} selectedComponent={selectedComponent} />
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
      case "mwr":
      case "twr":
        return <TrendingUp className="h-6 w-6" />
      case "portfolio-value-gross":
        return <DollarSign className="h-6 w-6" />
      case "income-received":
        return <Wallet className="h-6 w-6" />
      case "absolute-return":
        return <TrendingDown className="h-6 w-6" />
      case "portfolio-overtime":
        return <Clock className="h-6 w-6" />
      case "asset-allocation":
        return <PieChartIcon className="h-6 w-6" />
      case "currency-distribution":
        return <CurrencyDollar className="h-6 w-6" />
      case "asset-class-distribution":
        return <PieChartIcon className="h-6 w-6" />
      case "sub-asset-distribution":
        return <PieChartIcon className="h-6 w-6" />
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

  const getComponentPreview = (type: string, component: any) => {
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
              <p
                className="text-sm font-medium"
                style={{
                  color: colorTheme.headingTextColor,
                  fontFamily: branding.headingFont,
                  fontSize: `${branding.bodyTextSize.size}px`,
                  fontWeight: branding.bodyTextSize.weight,
                }}
              >
                Portfolio Value (Net)
              </p>
              <span style={{ color: colorTheme.mutedTextColor }}>$</span>
            </div>
            <p
              className="mt-2 text-2xl font-bold"
              style={{
                color: colorTheme.bodyTextColor,
                fontFamily: branding.bodyFont,
                fontSize: "24px",
                fontWeight: "bold",
              }}
            >
              $19.91M
            </p>
            <p className="mt-1 text-xs" style={{ color: colorTheme.positiveValueColor }}>
              +2.34% ($456K)
            </p>
          </div>
        )
      case "mwr":
        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{
                  color: colorTheme.headingTextColor,
                  fontFamily: branding.headingFont,
                  fontSize: `${branding.bodyTextSize.size}px`,
                  fontWeight: branding.bodyTextSize.weight,
                }}
              >
                MWR
              </p>
              <ToggleLeft className="h-5 w-5 text-muted-foreground" />
            </div>
            <p
              className="mt-2 text-3xl font-bold"
              style={{ color: colorTheme.positiveValueColor, fontFamily: branding.bodyFont }}
            >
              +8.83%
            </p>
          </div>
        )
      case "twr":
        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{
                  color: colorTheme.headingTextColor,
                  fontFamily: branding.headingFont,
                  fontSize: `${branding.bodyTextSize.size}px`,
                  fontWeight: branding.bodyTextSize.weight,
                }}
              >
                TWR
              </p>
              <ToggleLeft className="h-5 w-5 text-muted-foreground" />
            </div>
            <p
              className="mt-2 text-3xl font-bold"
              style={{ color: colorTheme.positiveValueColor, fontFamily: branding.bodyFont }}
            >
              +3.25%
            </p>
          </div>
        )
      case "portfolio-value-gross":
        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{
                  color: colorTheme.headingTextColor,
                  fontFamily: branding.headingFont,
                  fontSize: `${branding.bodyTextSize.size}px`,
                  fontWeight: branding.bodyTextSize.weight,
                }}
              >
                Portfolio Value (Gross)
              </p>
              <Trash2 className="h-5 w-5 text-muted-foreground" />
            </div>
            <p
              className="mt-2 text-3xl font-bold"
              style={{ color: colorTheme.bodyTextColor, fontFamily: branding.bodyFont }}
            >
              $20.36M
            </p>
          </div>
        )
      case "income-received":
        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{
                  color: colorTheme.headingTextColor,
                  fontFamily: branding.headingFont,
                  fontSize: `${branding.bodyTextSize.size}px`,
                  fontWeight: branding.bodyTextSize.weight,
                }}
              >
                Income Received
              </p>
              <Link2 className="h-5 w-5 text-muted-foreground" />
            </div>
            <p
              className="mt-2 text-3xl font-bold"
              style={{ color: colorTheme.bodyTextColor, fontFamily: branding.bodyFont }}
            >
              $0.00
            </p>
          </div>
        )
      case "absolute-return":
        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p
                className="text-sm font-medium"
                style={{
                  color: colorTheme.headingTextColor,
                  fontFamily: branding.headingFont,
                  fontSize: `${branding.bodyTextSize.size}px`,
                  fontWeight: branding.bodyTextSize.weight,
                }}
              >
                Absolute Return
              </p>
              <div className="flex items-center gap-1">
                <Download className="h-5 w-5 text-muted-foreground" />
                <Link2 className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
            <p
              className="mt-2 text-3xl font-bold"
              style={{ color: colorTheme.bodyTextColor, fontFamily: branding.bodyFont }}
            >
              $596.98K
            </p>
          </div>
        )
      case "portfolio-overtime":
        const portfolioChartType = widgetChartTypes[component.id] || "area"

        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <p
                  className="text-lg font-medium"
                  style={{ color: colorTheme.headingTextColor, fontFamily: branding.headingFont }}
                >
                  Portfolio overtime
                </p>
                <Info className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      {portfolioChartType === "table" && <Table className="h-4 w-4 mr-1" />}
                      {portfolioChartType === "pie" && <PieChart className="h-4 w-4 mr-1" />}
                      {portfolioChartType === "bar" && <BarChart3 className="h-4 w-4 mr-1" />}
                      {portfolioChartType === "line" && <LineChart className="h-4 w-4 mr-1" />}
                      {portfolioChartType === "area" && <AreaChart className="h-4 w-4 mr-1" />}
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "table")}>
                      <Table className="mr-2 h-4 w-4" />
                      Table View
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "pie")}>
                      <PieChart className="mr-2 h-4 w-4" />
                      Pie Chart
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "bar")}>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Bar Chart
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "line")}>
                      <LineChart className="mr-2 h-4 w-4" />
                      Line Chart
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "area")}>
                      <AreaChart className="mr-2 h-4 w-4" />
                      Area Chart
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <ExternalLink className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
              <span>Zoom</span>
              <div className="flex">
                <button className="rounded-l-md border border-r-0 px-2 py-1 hover:bg-gray-50">1M</button>
                <button className="border border-r-0 px-2 py-1 hover:bg-gray-50">3M</button>
                <button className="border border-r-0 bg-gray-100 px-2 py-1">6M</button>
                <button className="border border-r-0 px-2 py-1 hover:bg-gray-50">YTD</button>
                <button className="border border-r-0 px-2 py-1 hover:bg-gray-50">1Y</button>
                <button className="rounded-r-md border px-2 py-1 hover:bg-gray-50">All</button>
              </div>
            </div>

            {portfolioChartType === "area" && (
              <div className="mt-4 flex-1 min-h-0">
                <div className="relative h-full w-full">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 flex h-full flex-col justify-between text-xs text-gray-500">
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>22M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>21M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>20M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>19M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>18M</div>
                  </div>

                  {/* Chart area */}
                  <div className="absolute inset-y-0 left-8 right-0">
                    {/* Horizontal grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <div key={i} className="border-t border-gray-200"></div>
                      ))}
                    </div>

                    {/* Chart visualization */}
                    <div className="absolute inset-0">
                      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        {/* Area chart path */}
                        <path
                          d="M0,80 C5,70 10,75 15,60 C20,45 25,40 30,45 C35,50 40,55 45,50 C50,45 55,55 60,60 C65,65 70,60 75,55 C80,50 85,45 90,55 C95,65 100,60 100,60 L100,100 L0,100 Z"
                          fill="rgba(165, 120, 90, 0.2)"
                          stroke="none"
                        />
                        <path
                          d="M0,80 C5,70 10,75 15,60 C20,45 25,40 30,45 C35,50 40,55 45,50 C50,45 55,55 60,60 C65,65 70,60 75,55 C80,50 85,45 90,55 C95,65 100,60 100,60"
                          fill="none"
                          stroke="#a5785a"
                          strokeWidth="2"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                    </div>

                    {/* X-axis labels */}
                    <div className="absolute bottom-[-20px] flex w-full justify-between text-xs text-gray-500">
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Jan 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Feb 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Mar 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Apr 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>May 25</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {portfolioChartType === "line" && (
              <div className="mt-4 flex-1 min-h-0">
                <div className="relative h-full w-full">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 flex h-full flex-col justify-between text-xs text-gray-500">
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>22M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>21M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>20M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>19M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>18M</div>
                  </div>

                  {/* Chart area */}
                  <div className="absolute inset-y-0 left-8 right-0">
                    {/* Horizontal grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <div key={i} className="border-t border-gray-200"></div>
                      ))}
                    </div>

                    {/* Chart visualization */}
                    <div className="absolute inset-0">
                      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path
                          d="M0,80 C5,70 10,75 15,60 C20,45 25,40 30,45 C35,50 40,55 45,50 C50,45 55,55 60,60 C65,65 70,60 75,55 C80,50 85,45 90,55 C95,65 100,60 100,60"
                          fill="none"
                          stroke="#a5785a"
                          strokeWidth="2"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                    </div>

                    {/* X-axis labels */}
                    <div className="absolute bottom-[-20px] flex w-full justify-between text-xs text-gray-500">
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Jan 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Feb 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Mar 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Apr 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>May 25</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {portfolioChartType === "bar" && (
              <div className="mt-4 flex-1 min-h-0">
                <div className="relative h-full w-full">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 flex h-full flex-col justify-between text-xs text-gray-500">
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>22M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>21M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>20M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>19M</div>
                    <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>18M</div>
                  </div>

                  {/* Chart area */}
                  <div className="absolute inset-y-0 left-8 right-0">
                    {/* Horizontal grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <div key={i} className="border-t border-gray-200"></div>
                      ))}
                    </div>

                    {/* Chart visualization */}
                    <div className="absolute inset-0">
                      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <rect x="5" y="40" width="10" height="60" fill="#a5785a" />
                        <rect x="25" y="30" width="10" height="70" fill="#a5785a" />
                        <rect x="45" y="50" width="10" height="50" fill="#a5785a" />
                        <rect x="65" y="45" width="10" height="55" fill="#a5785a" />
                        <rect x="85" y="35" width="10" height="65" fill="#a5785a" />
                      </svg>
                    </div>

                    {/* X-axis labels */}
                    <div className="absolute bottom-[-20px] flex w-full justify-between text-xs text-gray-500">
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Jan 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Feb 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Mar 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>Apr 25</div>
                      <div style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>May 25</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {portfolioChartType === "pie" && (
              <div className="mt-4 flex-1 min-h-0 flex items-center justify-center">
                <svg className="h-3/4 w-3/4" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="20" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#a5785a"
                    strokeWidth="20"
                    strokeDasharray="251.2"
                    strokeDashoffset="62.8"
                    transform="rotate(-90 50 50)"
                  />
                  <text
                    x="50"
                    y="50"
                    dominantBaseline="middle"
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="bold"
                    fill="#333"
                  >
                    75%
                  </text>
                </svg>
                <div className="ml-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#a5785a" }}></div>
                    <span
                      className="text-xs"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      Current Value
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-gray-200"></div>
                    <span
                      className="text-xs"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      Target
                    </span>
                  </div>
                </div>
              </div>
            )}

            {portfolioChartType === "table" && (
              <div className="mt-4 flex-1 min-h-0 overflow-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-xs text-gray-600">
                      <th
                        className="pb-2 text-left font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Date
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Value
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Change
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-xs">
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        May 25, 2025
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $19.85M
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +0.3%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Apr 25, 2025
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $18.45M
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +2.1%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Mar 25, 2025
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $20.12M
                      </td>
                      <td
                        className="py-2 text-right text-red-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                      >
                        -1.5%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Feb 25, 2025
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $21.05M
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +3.2%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Jan 25, 2025
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $18.90M
                      </td>
                      <td
                        className="py-2 text-right text-red-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                      >
                        -0.8%
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Legend - only show for chart types */}
            {(portfolioChartType === "area" || portfolioChartType === "line" || portfolioChartType === "bar") && (
              <div className="mt-6 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "#a5785a" }}></div>
                <span
                  className="text-xs text-gray-700"
                  style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                >
                  Portfolio Value
                </span>
              </div>
            )}
          </div>
        )
      case "asset-allocation":
        const assetChartType = widgetChartTypes[component.id] || "donut"

        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <p
                  className="text-lg font-medium"
                  style={{ color: colorTheme.headingTextColor, fontFamily: branding.headingFont }}
                >
                  Asset Allocation
                </p>
                <Info className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      {assetChartType === "table" && <Table className="h-4 w-4 mr-1" />}
                      {assetChartType === "donut" && <PieChart className="h-4 w-4 mr-1" />}
                      {assetChartType === "pie" && <PieChart className="h-4 w-4 mr-1" />}
                      {assetChartType === "bar" && <BarChart3 className="h-4 w-4 mr-1" />}
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "donut")}>
                      <PieChart className="mr-2 h-4 w-4" />
                      Donut Chart
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "pie")}>
                      <PieChart className="mr-2 h-4 w-4" />
                      Pie Chart
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "bar")}>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Bar Chart
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "table")}>
                      <Table className="mr-2 h-4 w-4" />
                      Table View
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <ExternalLink className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            {assetChartType === "donut" && (
              <div className="mt-4 flex-1 min-h-0 flex items-center justify-center">
                <svg className="h-full w-full max-h-[250px]" viewBox="0 0 400 400">
                  {/* Donut chart */}
                  <g transform="translate(200, 200)">
                    {/* Alternative: 47% */}
                    <path d="M0,-150 A150,150 0 0,1 129.9,75 L0,0 Z" fill="#7f9d9d" stroke="white" strokeWidth="1" />
                    {/* Cash & Cash Equivalent: 13% */}
                    <path
                      d="M129.9,75 A150,150 0 0,1 -39.1,144.5 L0,0 Z"
                      fill="#4c6b9c"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Real Assets: 13% */}
                    <path
                      d="M-39.1,144.5 A150,150 0 0,1 -129.9,75 L0,0 Z"
                      fill="#a5785a"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Real Estate: 12% */}
                    <path
                      d="M-129.9,75 A150,150 0 0,1 -129.9,-75 L0,0 Z"
                      fill="#e6eef2"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Equity: 10% */}
                    <path
                      d="M-129.9,-75 A150,150 0 0,1 -39.1,-144.5 L0,0 Z"
                      fill="#1e3a4f"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Other: 5% */}
                    <path
                      d="M-39.1,-144.5 A150,150 0 0,1 0,-150 L0,0 Z"
                      fill="#a9a9a9"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Inner white circle to create donut */}
                    <circle cx="0" cy="0" r="100" fill="white" />
                  </g>

                  {/* Labels */}
                  <g className="text-xs">
                    {/* Alternative */}
                    <text
                      x="320"
                      y="150"
                      textAnchor="start"
                      dominantBaseline="middle"
                      fontSize="14"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Alternative
                    </text>
                    <text
                      x="320"
                      y="170"
                      textAnchor="start"
                      dominantBaseline="middle"
                      fontSize="14"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      47%
                    </text>

                    {/* Cash & Cash Equivalent */}
                    <text
                      x="260"
                      y="300"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="14"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Cash & Cash
                    </text>
                    <text
                      x="260"
                      y="320"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="14"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Equivalent
                    </text>
                    <text
                      x="260"
                      y="340"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="14"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      13%
                    </text>

                    {/* Real Assets */}
                    <text
                      x="120"
                      y="300"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="14"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Real Assets
                    </text>
                    <text
                      x="120"
                      y="320"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="14"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      13%
                    </text>

                    {/* Real Estate */}
                    <text
                      x="60"
                      y="200"
                      textAnchor="end"
                      dominantBaseline="middle"
                      fontSize="14"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Real Estate
                    </text>
                    <text
                      x="60"
                      y="220"
                      textAnchor="end"
                      dominantBaseline="middle"
                      fontSize="14"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      12%
                    </text>

                    {/* Equity */}
                    <text
                      x="100"
                      y="100"
                      textAnchor="end"
                      dominantBaseline="middle"
                      fontSize="14"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Equity
                    </text>
                    <text
                      x="100"
                      y="120"
                      textAnchor="end"
                      dominantBaseline="middle"
                      fontSize="14"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      10%
                    </text>

                    {/* Other */}
                    <text
                      x="180"
                      y="80"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="14"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Other
                    </text>
                    <text
                      x="180"
                      y="100"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="14"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      5%
                    </text>
                  </g>
                </svg>
              </div>
            )}

            {assetChartType === "pie" && (
              <div className="mt-4 flex-1 min-h-0 flex items-center justify-center">
                <svg className="h-full w-full max-h-[250px]" viewBox="0 0 400 400">
                  {/* Pie chart */}
                  <g transform="translate(200, 200)">
                    {/* Alternative: 47% */}
                    <path d="M0,0 L0,-150 A150,150 0 0,1 129.9,75 Z" fill="#7f9d9d" stroke="white" strokeWidth="1" />
                    {/* Cash & Cash Equivalent: 13% */}
                    <path
                      d="M0,0 L129.9,75 A150,150 0 0,1 -39.1,144.5 Z"
                      fill="#4c6b9c"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Real Assets: 13% */}
                    <path
                      d="M0,0 L-39.1,144.5 A150,150 0 0,1 -129.9,75 Z"
                      fill="#a5785a"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Real Estate: 12% */}
                    <path
                      d="M0,0 L-129.9,75 A150,150 0 0,1 -129.9,-75 Z"
                      fill="#e6eef2"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Equity: 10% */}
                    <path
                      d="M0,0 L-129.9,-75 A150,150 0 0,1 -39.1,-144.5 Z"
                      fill="#1e3a4f"
                      stroke="white"
                      strokeWidth="1"
                    />
                    {/* Other: 5% */}
                    <path
                      d="M0,0 L-39.1,-144.5 A150,150 0 0,1 0,-150 Z"
                      fill="#a9a9a9"
                      stroke="white"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Legend */}
                  <g transform="translate(330, 150)">
                    <rect x="0" y="0" width="15" height="15" fill="#7f9d9d" />
                    <text
                      x="25"
                      y="12"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Alternative (47%)
                    </text>

                    <rect x="0" y="25" width="15" height="15" fill="#4c6b9c" />
                    <text
                      x="25"
                      y="37"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Cash & Cash Equivalent (13%)
                    </text>

                    <rect x="0" y="50" width="15" height="15" fill="#a5785a" />
                    <text
                      x="25"
                      y="62"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Real Assets (13%)
                    </text>

                    <rect x="0" y="75" width="15" height="15" fill="#e6eef2" />
                    <text
                      x="25"
                      y="87"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Real Estate (12%)
                    </text>

                    <rect x="0" y="100" width="15" height="15" fill="#1e3a4f" />
                    <text
                      x="25"
                      y="112"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Equity (10%)
                    </text>

                    <rect x="0" y="125" width="15" height="15" fill="#a9a9a9" />
                    <text
                      x="25"
                      y="137"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Other (5%)
                    </text>
                  </g>
                </svg>
              </div>
            )}

            {assetChartType === "bar" && (
              <div className="mt-4 flex-1 min-h-0">
                <div className="relative h-full w-full">
                  <svg className="h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                    {/* Y-axis */}
                    <line x1="60" y1="30" x2="60" y2="250" stroke="#e2e8f0" strokeWidth="1" />
                    {/* X-axis */}
                    <line x1="60" y1="250" x2="380" y2="250" stroke="#e2e8f0" strokeWidth="1" />
                    {/* Y-axis labels */}
                    <text
                      x="55"
                      y="250"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      0%
                    </text>
                    <text
                      x="55"
                      y="200"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      10%
                    </text>
                    <text
                      x="55"
                      y="150"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      20%
                    </text>
                    <text
                      x="55"
                      y="100"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      30%
                    </text>
                    <text
                      x="55"
                      y="50"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      40%
                    </text>
                    {/* Horizontal grid lines */}
                    <line x1="60" y1="200" x2="380" y2="200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    <line x1="60" y1="150" x2="380" y2="150" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    <line x1="60" y1="100" x2="380" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    <line x1="60" y1="50" x2="380" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    {/* Bars */}
                    <rect x="80" y="133" width="30" height="117" fill="#7f9d9d" /> {/* Alternative: 47% */}
                    <rect x="130" y="218" width="30" height="32" fill="#4c6b9c" /> {/* Cash & Cash Equivalent: 13% */}
                    <rect x="180" y="218" width="30" height="32" fill="#a5785a" /> {/* Real Assets: 13% */}
                    <rect x="230" y="220" width="30" height="30" fill="#e6eef2" /> {/* Real Estate: 12% */}
                    <rect x="280" y="225" width="30" height="25" fill="#1e3a4f" /> {/* Equity: 10% */}
                    <rect x="330" y="238" width="30" height="12" fill="#a9a9a9" /> {/* Other: 5% */}
                    {/* X-axis labels */}
                    <text
                      x="95"
                      y="270"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Alternative
                    </text>
                    <text
                      x="145"
                      y="270"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Cash
                    </text>
                    <text
                      x="195"
                      y="270"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Real Assets
                    </text>
                    <text
                      x="245"
                      y="270"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Real Estate
                    </text>
                    <text
                      x="295"
                      y="270"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Equity
                    </text>
                    <text
                      x="345"
                      y="270"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Other
                    </text>
                    {/* Value labels */}
                    <text
                      x="95"
                      y="128"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      47%
                    </text>
                    <text
                      x="145"
                      y="213"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      13%
                    </text>
                    <text
                      x="195"
                      y="213"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      13%
                    </text>
                    <text
                      x="245"
                      y="215"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      12%
                    </text>
                    <text
                      x="295"
                      y="220"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      10%
                    </text>
                    <text
                      x="345"
                      y="233"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      5%
                    </text>
                  </svg>
                </div>
              </div>
            )}

            {assetChartType === "table" && (
              <div className="mt-4 flex-1 min-h-0 overflow-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-xs text-gray-600">
                      <th
                        className="pb-2 text-left font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Asset Class
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Allocation
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Target
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Difference
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-xs">
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Alternative
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        47%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        45%
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +2%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Cash & Cash Equivalent
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        13%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        10%
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +3%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Real Assets
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        13%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        15%
                      </td>
                      <td
                        className="py-2 text-right text-red-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                      >
                        -2%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Real Estate
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        12%
                      </td>
                      <td
                        className="py-2 text-right text-red-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                      >
                        -3%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Equity
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        10%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        12%
                      </td>
                      <td
                        className="py-2 text-right text-red-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                      >
                        -2%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Other
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        5%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        3%
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +2%
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )
      case "asset-class-distribution":
        const assetClassChartType = widgetChartTypes[component.id] || "default"

        return (
          <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <p
                  className="text-lg font-medium"
                  style={{ color: colorTheme.headingTextColor, fontFamily: branding.headingFont }}
                >
                  Asset Class Wise Distribution
                </p>
                <Info className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      {assetClassChartType === "default" && <PieChartIcon className="h-4 w-4 mr-1" />}
                      {assetClassChartType === "table" && <Table className="h-4 w-4 mr-1" />}
                      {assetClassChartType === "pie" && <PieChart className="h-4 w-4 mr-1" />}
                      {assetClassChartType === "bar" && <BarChart3 className="h-4 w-4 mr-1" />}
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "default")}>
                      <PieChartIcon className="mr-2 h-4 w-4" />
                      Default View
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "pie")}>
                      <PieChart className="mr-2 h-4 w-4" />
                      Pie Chart
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "bar")}>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Bar Chart
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "table")}>
                      <Table className="mr-2 h-4 w-4" />
                      Table View
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <ExternalLink className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            {assetClassChartType === "default" && (
              <div className="mt-4 space-y-6 overflow-auto max-h-[calc(100%-40px)]">
                {/* Equities */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Equities</span>
                    <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>45.07%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div className="h-2 rounded-full" style={{ width: "45.07%", backgroundColor: "#a5785a" }}></div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div>
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 8.94M</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Current Value
                      </div>
                    </div>
                    <div className="text-right">
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 8.21M</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Absolute return
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                      Contribution to Portfolio MWR
                    </div>
                    <div
                      style={{
                        backgroundColor: "rgba(22, 163, 74, 0.1)",
                        color: colorTheme.positiveValueColor,
                        fontFamily: branding.bodyFont,
                        fontWeight: "bold",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      12.96%
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-gray-200"></div>

                {/* Fixed Income */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                      Fixed Income
                    </span>
                    <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>28.38%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div className="h-2 rounded-full" style={{ width: "28.38%", backgroundColor: "#a5785a" }}></div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div>
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 5.66M</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Current Value
                      </div>
                    </div>
                    <div className="text-right">
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 56.84K</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Absolute return
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                      Contribution to Portfolio MWR
                    </div>
                    <div
                      style={{
                        backgroundColor: "rgba(220, 38, 38, 0.1)",
                        color: colorTheme.negativeValueColor,
                        fontFamily: branding.bodyFont,
                        fontWeight: "bold",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      -0.84%
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-gray-200"></div>

                {/* Alternatives */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                      Alternatives
                    </span>
                    <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>15.53%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div className="h-2 rounded-full" style={{ width: "15.53%", backgroundColor: "#a5785a" }}></div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div>
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 2.90M</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Current Value
                      </div>
                    </div>
                    <div className="text-right">
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 22.45K</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Absolute return
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                      Contribution to Portfolio MWR
                    </div>
                    <div
                      style={{
                        backgroundColor: "rgba(22, 163, 74, 0.1)",
                        color: colorTheme.positiveValueColor,
                        fontFamily: branding.bodyFont,
                        fontWeight: "bold",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      0.53%
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-gray-200"></div>

                {/* Real Estate */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Real Estate</span>
                    <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>7.25%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div className="h-2 rounded-full" style={{ width: "7.25%", backgroundColor: "#a5785a" }}></div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div>
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 1.45M</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Current Value
                      </div>
                    </div>
                    <div className="text-right">
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 8.32K</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Absolute return
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                      Contribution to Portfolio MWR
                    </div>
                    <div
                      style={{
                        backgroundColor: "rgba(22, 163, 74, 0.1)",
                        color: colorTheme.positiveValueColor,
                        fontFamily: branding.bodyFont,
                        fontWeight: "bold",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      0.18%
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-gray-200"></div>

                {/* Cash */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Cash</span>
                    <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>3.77%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div className="h-2 rounded-full" style={{ width: "3.77%", backgroundColor: "#a5785a" }}></div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div>
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 0.75M</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Current Value
                      </div>
                    </div>
                    <div className="text-right">
                      <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 2.23K</div>
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Absolute return
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                      Contribution to Portfolio MWR
                    </div>
                    <div
                      style={{
                        backgroundColor: "rgba(220, 38, 38, 0.1)",
                        color: colorTheme.negativeValueColor,
                        fontFamily: branding.bodyFont,
                        fontWeight: "bold",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      -0.05%
                    </div>
                  </div>
                </div>
              </div>
            )}

            {assetClassChartType === "pie" && (
              <div className="mt-4 flex-1 min-h-0 flex items-center justify-center">
                <svg className="h-full w-full max-h-[300px]" viewBox="0 0 500 400">
                  {/* Pie chart */}
                  <g transform="translate(200, 200)">
                    {/* Equities: 45.07% */}
                    <path d="M0,0 L0,-150 A150,150 0 1,1 -146.5,32.5 Z" fill="#a5785a" stroke="white" strokeWidth="2" />
                    {/* Fixed Income: 28.38% */}
                    <path
                      d="M0,0 L-146.5,32.5 A150,150 0 0,1 -39.1,144.5 Z"
                      fill="#7f9d9d"
                      stroke="white"
                      strokeWidth="2"
                    />
                    {/* Alternatives: 15.53% */}
                    <path
                      d="M0,0 L-39.1,144.5 A150,150 0 0,1 39.1,144.5 Z"
                      fill="#4c6b9c"
                      stroke="white"
                      strokeWidth="2"
                    />
                    {/* Real Estate: 7.25% */}
                    <path
                      d="M0,0 L39.1,144.5 A150,150 0 0,1 65.3,135.0 Z"
                      fill="#e6eef2"
                      stroke="white"
                      strokeWidth="2"
                    />
                    {/* Cash: 3.77% */}
                    <path d="M0,0 L65.3,135.0 A150,150 0 0,1 0,-150 Z" fill="#1e3a4f" stroke="white" strokeWidth="2" />
                  </g>

                  {/* Legend */}
                  <g transform="translate(380, 100)">
                    <rect x="0" y="0" width="15" height="15" fill="#a5785a" />
                    <text
                      x="25"
                      y="12"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Equities (45.07%)
                    </text>

                    <rect x="0" y="25" width="15" height="15" fill="#7f9d9d" />
                    <text
                      x="25"
                      y="37"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Fixed Income (28.38%)
                    </text>

                    <rect x="0" y="50" width="15" height="15" fill="#4c6b9c" />
                    <text
                      x="25"
                      y="62"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Alternatives (15.53%)
                    </text>

                    <rect x="0" y="75" width="15" height="15" fill="#e6eef2" />
                    <text
                      x="25"
                      y="87"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Real Estate (7.25%)
                    </text>

                    <rect x="0" y="100" width="15" height="15" fill="#1e3a4f" />
                    <text
                      x="25"
                      y="112"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Cash (3.77%)
                    </text>
                  </g>
                </svg>
              </div>
            )}

            {assetClassChartType === "bar" && (
              <div className="mt-4 flex-1 min-h-0">
                <div className="relative h-full w-full">
                  <svg className="h-full w-full" viewBox="0 0 500 350" preserveAspectRatio="none">
                    {/* Y-axis */}
                    <line x1="60" y1="30" x2="60" y2="280" stroke="#e2e8f0" strokeWidth="1" />
                    {/* X-axis */}
                    <line x1="60" y1="280" x2="480" y2="280" stroke="#e2e8f0" strokeWidth="1" />
                    {/* Y-axis labels */}
                    <text
                      x="55"
                      y="280"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      0%
                    </text>
                    <text
                      x="55"
                      y="220"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      20%
                    </text>
                    <text
                      x="55"
                      y="160"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      40%
                    </text>
                    <text
                      x="55"
                      y="100"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      60%
                    </text>
                    <text
                      x="55"
                      y="40"
                      textAnchor="end"
                      fontSize="12"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                    >
                      80%
                    </text>
                    {/* Horizontal grid lines */}
                    <line x1="60" y1="220" x2="480" y2="220" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    <line x1="60" y1="160" x2="480" y2="160" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    <line x1="60" y1="100" x2="480" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    <line x1="60" y1="40" x2="480" y2="40" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    {/* Bars */}
                    <rect x="90" y="55" width="60" height="225" fill="#a5785a" /> {/* Equities: 45.07% */}
                    <rect x="170" y="225" width="60" height="55" fill="#7f9d9d" /> {/* Fixed Income: 28.38% */}
                    <rect x="250" y="266" width="60" height="14" fill="#4c6b9c" /> {/* Alternatives: 15.53% */}
                    <rect x="330" y="276" width="60" height="4" fill="#e6eef2" /> {/* Real Estate: 7.25% */}
                    <rect x="410" y="278" width="60" height="2" fill="#1e3a4f" /> {/* Cash: 3.77% */}
                    {/* X-axis labels */}
                    <text
                      x="120"
                      y="300"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Equities
                    </text>
                    <text
                      x="200"
                      y="300"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Fixed Income
                    </text>
                    <text
                      x="280"
                      y="300"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Alternatives
                    </text>
                    <text
                      x="360"
                      y="300"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Real Estate
                    </text>
                    <text
                      x="440"
                      y="300"
                      textAnchor="middle"
                      fontSize="10"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                    >
                      Cash
                    </text>
                    {/* Value labels */}
                    <text
                      x="120"
                      y="50"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      45.07%
                    </text>
                    <text
                      x="200"
                      y="220"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      28.38%
                    </text>
                    <text
                      x="280"
                      y="261"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      15.53%
                    </text>
                    <text
                      x="360"
                      y="271"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      7.25%
                    </text>
                    <text
                      x="440"
                      y="273"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                    >
                      3.77%
                    </text>
                  </svg>
                </div>
              </div>
            )}

            {assetClassChartType === "table" && (
              <div className="mt-4 flex-1 min-h-0 overflow-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-xs text-gray-600">
                      <th
                        className="pb-2 text-left font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Asset Class
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Allocation
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Current Value
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Absolute Return
                      </th>
                      <th
                        className="pb-2 text-right font-normal"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        MWR Contribution
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-xs">
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Equities
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        45.07%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $8.94M
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $8.21M
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +12.96%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Fixed Income
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        28.38%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $5.66M
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        -$56.84K
                      </td>
                      <td
                        className="py-2 text-right text-red-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                      >
                        -0.84%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Alternatives
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        15.53%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $2.90M
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $22.45K
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +0.53%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Real Estate
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        7.25%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $1.45M
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $8.32K
                      </td>
                      <td
                        className="py-2 text-right text-green-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                      >
                        +0.18%
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                        Cash
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        3.77%
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        $0.75M
                      </td>
                      <td
                        className="py-2 text-right"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        -$2.23K
                      </td>
                      <td
                        className="py-2 text-right text-red-600"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                      >
                        -0.05%
                      </td>
                    </tr>
                    <tr className="font-semibold">
                      <td
                        className="pt-2"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        Total
                      </td>
                      <td
                        className="pt-2 text-right"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        100.00%
                      </td>
                      <td
                        className="pt-2 text-right"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        $19.90M
                      </td>
                      <td
                        className="pt-2 text-right"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                      >
                        $8.19M
                      </td>
                      <td
                        className="pt-2 text-right text-green-600"
                        style={{ fontFamily: branding.headingFont, color: colorTheme.positiveValueColor }}
                      >
                        +12.78%
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )
      case "sub-asset-distribution":
          const subAssetClassChartType = widgetChartTypes[component.id] || "default"
  
          return (
            <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <p
                    className="text-lg font-medium"
                    style={{ color: colorTheme.headingTextColor, fontFamily: branding.headingFont }}
                  >
                    Sub Asset Wise Distribution
                  </p>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 px-2">
                        {subAssetClassChartType === "default" && <PieChartIcon className="h-4 w-4 mr-1" />}
                        {subAssetClassChartType === "table" && <Table className="h-4 w-4 mr-1" />}
                        {subAssetClassChartType === "pie" && <PieChart className="h-4 w-4 mr-1" />}
                        {subAssetClassChartType === "bar" && <BarChart3 className="h-4 w-4 mr-1" />}
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "default")}>
                        <PieChartIcon className="mr-2 h-4 w-4" />
                        Default View
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "pie")}>
                        <PieChart className="mr-2 h-4 w-4" />
                        Pie Chart
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "bar")}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Bar Chart
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "table")}>
                        <Table className="mr-2 h-4 w-4" />
                        Table View
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <ExternalLink className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>
  
              {subAssetClassChartType === "default" && (
                <div className="mt-4 space-y-6 overflow-auto max-h-[calc(100%-40px)]">
                  {/* Listed Equities */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Listed Equities</span>
                      <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>68.35%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div className="h-2 rounded-full" style={{ width: "68.35%", backgroundColor: "#a5785a" }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 13.61M</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Current Value
                        </div>
                      </div>
                      <div className="text-right">
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 1.45M</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Absolute return
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Contribution to Portfolio MWR
                      </div>
                      <div
                        style={{
                          backgroundColor: "rgba(22, 163, 74, 0.1)",
                          color: colorTheme.positiveValueColor,
                          fontFamily: branding.bodyFont,
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        21.41%
                      </div>
                    </div>
                  </div>
  
                  <div className="h-px w-full bg-gray-200"></div>
  
                  {/* Bonds */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Bonds</span>
                      <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>21.12%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div className="h-2 rounded-full" style={{ width: "21.12%", backgroundColor: "#a5785a" }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 4.2M</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Current Value
                        </div>
                      </div>
                      <div className="text-right">
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 323.85K</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Absolute return
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Contribution to Portfolio MWR
                      </div>
                      <div
                        style={{
                          backgroundColor: "rgba(220, 38, 38, 0.1)",
                          color: colorTheme.negativeValueColor,
                          fontFamily: branding.bodyFont,
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        -4.79%
                      </div>
                    </div>
                  </div>
  
                  <div className="h-px w-full bg-gray-200"></div>
  
                  {/* Equity Structured Products */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Equity Structured Products</span>
                      <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>7.20%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div className="h-2 rounded-full" style={{ width: "7.20%", backgroundColor: "#a5785a" }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 1.43M</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Current Value
                        </div>
                      </div>
                      <div className="text-right">
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 503.56K</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Absolute return
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Contribution to Portfolio MWR
                      </div>
                      <div
                        style={{
                          backgroundColor: "rgba(220, 38, 38, 0.1)",
                          color: colorTheme.negativeValueColor,
                          fontFamily: branding.bodyFont,
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        -7.45%
                      </div>
                    </div>
                  </div>
  
                  <div className="h-px w-full bg-gray-200"></div>
  
                  {/* Equity Funds */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Equity Funds</span>
                      <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>4.14%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div className="h-2 rounded-full" style={{ width: "4.14%", backgroundColor: "#a5785a" }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 824K</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Current Value
                        </div>
                      </div>
                      <div className="text-right">
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 27.34K</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Absolute return
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Contribution to Portfolio MWR
                      </div>
                      <div
                        style={{
                          backgroundColor: "rgba(220, 38, 38, 0.1)",
                          color: colorTheme.negativeValueColor,
                          fontFamily: branding.bodyFont,
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        -0.40%
                      </div>
                    </div>
                  </div>
  
                  <div className="h-px w-full bg-gray-200"></div>
  
                  {/* Fixed Income Funds */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Fixed Income Funds</span>
                      <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>0.90%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div className="h-2 rounded-full" style={{ width: "0.90%", backgroundColor: "#a5785a" }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 179.67K</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Current Value
                        </div>
                      </div>
                      <div className="text-right">
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 4.01K</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Absolute return
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Contribution to Portfolio MWR
                      </div>
                      <div
                        style={{
                          backgroundColor: "rgba(22, 163, 74, 0.1)",
                          color: colorTheme.positiveValueColor,
                          fontFamily: branding.bodyFont,
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        0.06%
                      </div>
                    </div>
                  </div>
  
                  <div className="h-px w-full bg-gray-200"></div>
  
                  {/* Current Accounts */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Current Accounts</span>
                      <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>0.59%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div className="h-2 rounded-full" style={{ width: "0.59%", backgroundColor: "#a5785a" }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 116.55K</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Current Value
                        </div>
                      </div>
                      <div className="text-right">
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 0</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Absolute return
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Contribution to Portfolio MWR
                      </div>
                      <div
                        style={{
                          backgroundColor: "rgba(22, 163, 74, 0.1)",
                          color: colorTheme.positiveValueColor,
                          fontFamily: branding.bodyFont,
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        0.00%
                      </div>
                    </div>
                  </div>
  
                  <div className="h-px w-full bg-gray-200"></div>
  
                  {/* Loans */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Loans</span>
                      <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>-2.30%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div className="h-2 rounded-full" style={{ width: "2.30%", backgroundColor: "#a5785a" }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 457.87K</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Current Value
                        </div>
                      </div>
                      <div className="text-right">
                        <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 0</div>
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                          Absolute return
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>
                        Contribution to Portfolio MWR
                      </div>
                      <div
                        style={{
                          backgroundColor: "rgba(22, 163, 74, 0.1)",
                          color: colorTheme.positiveValueColor,
                          fontFamily: branding.bodyFont,
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        0.00%
                      </div>
                    </div>
                  </div>
                </div>
              )}
  
              {subAssetClassChartType === "pie" && (
                <div className="mt-4 flex-1 min-h-0 flex items-center justify-center">
                  <svg className="h-full w-full max-h-[300px]" viewBox="0 0 500 400">
                    {/* Pie chart */}
                    <g transform="translate(200, 200)">
                      {/* Listed Equities: 68.35% */}
                      <path d="M0,0 L0,-150 A150,150 0 1,1 -146.5,32.5 Z" fill="#a5785a" stroke="white" strokeWidth="2" />
                      {/* Bonds: 21.12% */}
                      <path
                        d="M0,0 L-146.5,32.5 A150,150 0 0,1 -39.1,144.5 Z"
                        fill="#7f9d9d"
                        stroke="white"
                        strokeWidth="2"
                      />
                      {/* Equity Structured Products: 7.20% */}
                      <path
                        d="M0,0 L-39.1,144.5 A150,150 0 0,1 39.1,144.5 Z"
                        fill="#4c6b9c"
                        stroke="white"
                        strokeWidth="2"
                      />
                      {/* Equity Funds: 4.14% */}
                      <path
                        d="M0,0 L39.1,144.5 A150,150 0 0,1 65.3,135.0 Z"
                        fill="#e6eef2"
                        stroke="white"
                        strokeWidth="2"
                      />
                      {/* Fixed Income Funds: 0.90% */}
                      <path
                        d="M0,0 L65.3,135.0 A150,150 0 0,1 0,-150 Z"
                        fill="#1e3a4f"
                        stroke="white"
                        strokeWidth="2"
                      />
                    </g>
  
                    {/* Legend */}
                    <g transform="translate(380, 100)">
                      <rect x="0" y="0" width="15" height="15" fill="#a5785a" />
                      <text
                        x="25"
                        y="12"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Listed Equities (68.35%)
                      </text>
  
                      <rect x="0" y="25" width="15" height="15" fill="#7f9d9d" />
                      <text
                        x="25"
                        y="37"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Bonds (21.12%)
                      </text>
  
                      <rect x="0" y="50" width="15" height="15" fill="#4c6b9c" />
                      <text
                        x="25"
                        y="62"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Equity Structured Products (7.20%)
                      </text>
  
                      <rect x="0" y="75" width="15" height="15" fill="#e6eef2" />
                      <text
                        x="25"
                        y="87"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Equity Funds (4.14%)
                      </text>
  
                      <rect x="0" y="100" width="15" height="15" fill="#1e3a4f" />
                      <text
                        x="25"
                        y="112"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Fixed Income Funds (0.90%)
                      </text>
                    </g>
                  </svg>
                </div>
              )}
  
              {subAssetClassChartType === "bar" && (
                <div className="mt-4 flex-1 min-h-0">
                  <div className="relative h-full w-full">
                    <svg className="h-full w-full" viewBox="0 0 500 350" preserveAspectRatio="none">
                      {/* Y-axis */}
                      <line x1="60" y1="30" x2="60" y2="280" stroke="#e2e8f0" strokeWidth="1" />
                      {/* X-axis */}
                      <line x1="60" y1="280" x2="480" y2="280" stroke="#e2e8f0" strokeWidth="1" />
                      {/* Y-axis labels */}
                      <text
                        x="55"
                        y="280"
                        textAnchor="end"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                      >
                        0%
                      </text>
                      <text
                        x="55"
                        y="220"
                        textAnchor="end"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                      >
                        20%
                      </text>
                      <text
                        x="55"
                        y="160"
                        textAnchor="end"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                      >
                        40%
                      </text>
                      <text
                        x="55"
                        y="100"
                        textAnchor="end"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                      >
                        60%
                      </text>
                      <text
                        x="55"
                        y="40"
                        textAnchor="end"
                        fontSize="12"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}
                      >
                        80%
                      </text>
                      {/* Horizontal grid lines */}
                      <line x1="60" y1="220" x2="480" y2="220" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                      <line x1="60" y1="160" x2="480" y2="160" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                      <line x1="60" y1="100" x2="480" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                      <line x1="60" y1="40" x2="480" y2="40" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                      {/* Bars */}
                      <rect x="90" y="55" width="60" height="225" fill="#a5785a" /> {/* Listed Equities: 68.35% */}
                      <rect x="170" y="225" width="60" height="55" fill="#7f9d9d" /> {/* Bonds: 21.12% */}
                      <rect x="250" y="266" width="60" height="14" fill="#4c6b9c" /> {/* Equity Structured Products: 7.20% */}
                      <rect x="330" y="276" width="60" height="4" fill="#e6eef2" /> {/* Equity Funds: 4.14% */}
                      <rect x="410" y="278" width="60" height="2" fill="#1e3a4f" /> {/* Fixed Income Funds: 0.90% */}
                      {/* X-axis labels */}
                      <text
                        x="120"
                        y="300"
                        textAnchor="middle"
                        fontSize="10"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Listed Equities
                      </text>
                      <text
                        x="200"
                        y="300"
                        textAnchor="middle"
                        fontSize="10"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Bonds
                      </text>
                      <text
                        x="280"
                        y="300"
                        textAnchor="middle"
                        fontSize="10"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Equity Structured Products
                      </text>
                      <text
                        x="360"
                        y="300"
                        textAnchor="middle"
                        fontSize="10"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Equity Funds
                      </text>
                      <text
                        x="440"
                        y="300"
                        textAnchor="middle"
                        fontSize="10"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                      >
                        Fixed Income Funds
                      </text>
                      {/* Value labels */}
                      <text
                        x="120"
                        y="50"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="bold"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                      >
                        68.35%
                      </text>
                      <text
                        x="200"
                        y="220"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="bold"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                      >
                        28.38%
                      </text>
                      <text
                        x="280"
                        y="261"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="bold"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                      >
                        15.53%
                      </text>
                      <text
                        x="360"
                        y="271"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="bold"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                      >
                        7.25%
                      </text>
                      <text
                        x="440"
                        y="273"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="bold"
                        style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}
                      >
                        3.77%
                      </text>
                    </svg>
                  </div>
                </div>
              )}
  
              {subAssetClassChartType === "table" && (
                <div className="mt-4 flex-1 min-h-0 overflow-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-xs text-gray-600">
                        <th
                          className="pb-2 text-left font-normal"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          Asset Class
                        </th>
                        <th
                          className="pb-2 text-right font-normal"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          Allocation
                        </th>
                        <th
                          className="pb-2 text-right font-normal"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          Current Value
                        </th>
                        <th
                          className="pb-2 text-right font-normal"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          Absolute Return
                        </th>
                        <th
                          className="pb-2 text-right font-normal"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          MWR Contribution
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-xs">
                      <tr className="border-b">
                        <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                          Equities
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          45.07%
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          $8.94M
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          $8.21M
                        </td>
                        <td
                          className="py-2 text-right text-green-600"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                        >
                          +12.96%
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                          Fixed Income
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          28.38%
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          $5.66M
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          -$56.84K
                        </td>
                        <td
                          className="py-2 text-right text-red-600"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                        >
                          -0.84%
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                          Alternatives
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          15.53%
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          $2.90M
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          $22.45K
                        </td>
                        <td
                          className="py-2 text-right text-green-600"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                        >
                          +0.53%
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                          Real Estate
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          7.25%
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          $1.45M
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          $8.32K
                        </td>
                        <td
                          className="py-2 text-right text-green-600"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}
                        >
                          +0.18%
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>
                          Cash
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          3.77%
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          $0.75M
                        </td>
                        <td
                          className="py-2 text-right"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}
                        >
                          -$2.23K
                        </td>
                        <td
                          className="py-2 text-right text-red-600"
                          style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}
                        >
                          -0.05%
                        </td>
                      </tr>
                      <tr className="font-semibold">
                        <td
                          className="pt-2"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          Total
                        </td>
                        <td
                          className="pt-2 text-right"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          100.00%
                        </td>
                        <td
                          className="pt-2 text-right"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          $19.90M
                        </td>
                        <td
                          className="pt-2 text-right"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}
                        >
                          $8.19M
                        </td>
                        <td
                          className="pt-2 text-right text-green-600"
                          style={{ fontFamily: branding.headingFont, color: colorTheme.positiveValueColor }}
                        >
                          +12.78%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )
          case "currency-distribution":
            const currencyDistributionChartType = widgetChartTypes[component.id] || "default"
    
            return (
              <div className="flex h-full w-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p
                      className="text-lg font-medium"
                      style={{ color: colorTheme.headingTextColor, fontFamily: branding.headingFont }}
                    >
                      Currency Wise Distribution
                    </p>
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          {currencyDistributionChartType === "default" && <PieChartIcon className="h-4 w-4 mr-1" />}
                          {currencyDistributionChartType === "table" && <Table className="h-4 w-4 mr-1" />}
                          {currencyDistributionChartType === "pie" && <PieChart className="h-4 w-4 mr-1" />}
                          {currencyDistributionChartType === "bar" && <BarChart3 className="h-4 w-4 mr-1" />}
                          <ChevronDown className="h-3 w-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "default")}> <PieChartIcon className="mr-2 h-4 w-4" /> Default View </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "pie")}> <PieChart className="mr-2 h-4 w-4" /> Pie Chart </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "bar")}> <BarChart3 className="mr-2 h-4 w-4" /> Bar Chart </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChartTypeChange(component.id, "table")}> <Table className="mr-2 h-4 w-4" /> Table View </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <ExternalLink className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                {/* Currency Data */}
                {currencyDistributionChartType === "default" && (
                  <div className="mt-4 space-y-6 overflow-auto max-h-[calc(100%-40px)]">
                    {/* US Dollar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>US Dollar ($)</span>
                        <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>75.07%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 rounded-full" style={{ width: "75.07%", backgroundColor: "#4F46E5" }}></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div>
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 14.94M</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Current Value</div>
                        </div>
                        <div className="text-right">
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 1.21M</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Absolute return</div>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Contribution to Portfolio MWR</div>
                        <div style={{ backgroundColor: "rgba(22, 163, 74, 0.1)", color: colorTheme.positiveValueColor, fontFamily: branding.bodyFont, fontWeight: "bold", padding: "2px 8px", borderRadius: "4px" }}>17.96%</div>
                      </div>
                    </div>

                    <div className="h-px w-full bg-gray-200"></div>

                    {/* Pound Sterling */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Pound Sterling (£)</span>
                        <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>18.38%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 rounded-full" style={{ width: "18.38%", backgroundColor: "#E11D48" }}></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div>
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 3.66M</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Current Value</div>
                        </div>
                        <div className="text-right">
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 36.84K</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Absolute return</div>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Contribution to Portfolio MWR</div>
                        <div style={{ backgroundColor: "rgba(220, 38, 38, 0.1)", color: colorTheme.negativeValueColor, fontFamily: branding.bodyFont, fontWeight: "bold", padding: "2px 8px", borderRadius: "4px" }}>-0.54%</div>
                      </div>
                    </div>

                    <div className="h-px w-full bg-gray-200"></div>

                    {/* Euro */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Euro (€)</span>
                        <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>4.53%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 rounded-full" style={{ width: "4.53%", backgroundColor: "#16A34A" }}></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div>
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 902.53K</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Current Value</div>
                        </div>
                        <div className="text-right">
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 353.56K</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Absolute return</div>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Contribution to Portfolio MWR</div>
                        <div style={{ backgroundColor: "rgba(220, 38, 38, 0.1)", color: colorTheme.negativeValueColor, fontFamily: branding.bodyFont, fontWeight: "bold", padding: "2px 8px", borderRadius: "4px" }}>-5.23%</div>
                      </div>
                    </div>

                    <div className="h-px w-full bg-gray-200"></div>

                    {/* Swiss Franc */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Swiss Franc (Fr)</span>
                        <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>1.07%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 rounded-full" style={{ width: "1.07%", backgroundColor: "#F59E42" }}></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div>
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 212.61K</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Current Value</div>
                        </div>
                        <div className="text-right">
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 202.67K</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Absolute return</div>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Contribution to Portfolio MWR</div>
                        <div style={{ backgroundColor: "rgba(220, 38, 38, 0.1)", color: colorTheme.negativeValueColor, fontFamily: branding.bodyFont, fontWeight: "bold", padding: "2px 8px", borderRadius: "4px" }}>-3.00%</div>
                      </div>
                    </div>

                    <div className="h-px w-full bg-gray-200"></div>

                    {/* Indian Rupee */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Indian Rupee (₹)</span>
                        <span style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>0.95%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 rounded-full" style={{ width: "0.95%", backgroundColor: "#6366F1" }}></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div>
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>$ 188.35K</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Current Value</div>
                        </div>
                        <div className="text-right">
                          <div style={{ fontFamily: branding.bodyFont, fontWeight: "bold" }}>- $ 24.63K</div>
                          <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Absolute return</div>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div style={{ color: colorTheme.mutedTextColor, fontFamily: branding.bodyFont }}>Contribution to Portfolio MWR</div>
                        <div style={{ backgroundColor: "rgba(220, 38, 38, 0.1)", color: colorTheme.negativeValueColor, fontFamily: branding.bodyFont, fontWeight: "bold", padding: "2px 8px", borderRadius: "4px" }}>-0.36%</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Pie, Bar, and Table views can be updated similarly with the new data if needed */}
                {currencyDistributionChartType === "pie" && (
                  <div className="mt-4 flex-1 min-h-0 flex items-center justify-center">
                    <svg className="h-full w-full max-h-[300px]" viewBox="0 0 500 400">
                      {/* Pie chart */}
                      <g transform="translate(200, 200)">
                        {/* US Dollar: 75.07% */}
                        <path d="M0,0 L0,-150 A150,150 0 1,1 -146.5,32.5 Z" fill="#4F46E5" stroke="white" strokeWidth="2" />
                        {/* Pound Sterling: 18.38% */}
                        <path d="M0,0 L-146.5,32.5 A150,150 0 0,1 -39.1,144.5 Z" fill="#E11D48" stroke="white" strokeWidth="2" />
                        {/* Euro: 4.53% */}
                        <path d="M0,0 L-39.1,144.5 A150,150 0 0,1 39.1,144.5 Z" fill="#16A34A" stroke="white" strokeWidth="2" />
                        {/* Swiss Franc: 1.07% */}
                        <path d="M0,0 L39.1,144.5 A150,150 0 0,1 65.3,135.0 Z" fill="#F59E42" stroke="white" strokeWidth="2" />
                        {/* Indian Rupee: 0.95% */}
                        <path d="M0,0 L65.3,135.0 A150,150 0 0,1 0,-150 Z" fill="#6366F1" stroke="white" strokeWidth="2" />
                      </g>

                      {/* Legend */}
                      <g transform="translate(380, 100)">
                        <rect x="0" y="0" width="15" height="15" fill="#4F46E5" />
                        <text x="25" y="12" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>US Dollar (75.07%)</text>

                        <rect x="0" y="25" width="15" height="15" fill="#E11D48" />
                        <text x="25" y="37" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Pound Sterling (18.38%)</text>

                        <rect x="0" y="50" width="15" height="15" fill="#16A34A" />
                        <text x="25" y="62" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Euro (4.53%)</text>

                        <rect x="0" y="75" width="15" height="15" fill="#F59E42" />
                        <text x="25" y="87" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Swiss Franc (1.07%)</text>

                        <rect x="0" y="100" width="15" height="15" fill="#6366F1" />
                        <text x="25" y="112" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Indian Rupee (0.95%)</text>
                      </g>
                    </svg>
                  </div>
                )}

                {currencyDistributionChartType === "bar" && (
                  <div className="mt-4 flex-1 min-h-0">
                    <div className="relative h-full w-full">
                      <svg className="h-full w-full" viewBox="0 0 500 350" preserveAspectRatio="none">
                        {/* Y-axis */}
                        <line x1="60" y1="30" x2="60" y2="280" stroke="#e2e8f0" strokeWidth="1" />
                        {/* X-axis */}
                        <line x1="60" y1="280" x2="480" y2="280" stroke="#e2e8f0" strokeWidth="1" />
                        {/* Y-axis labels */}
                        <text x="55" y="280" textAnchor="end" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>0%</text>
                        <text x="55" y="220" textAnchor="end" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>20%</text>
                        <text x="55" y="160" textAnchor="end" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>40%</text>
                        <text x="55" y="100" textAnchor="end" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>60%</text>
                        <text x="55" y="40" textAnchor="end" fontSize="12" style={{ fontFamily: branding.bodyFont, color: colorTheme.mutedTextColor }}>80%</text>
                        {/* Horizontal grid lines */}
                        <line x1="60" y1="220" x2="480" y2="220" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                        <line x1="60" y1="160" x2="480" y2="160" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                        <line x1="60" y1="100" x2="480" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                        <line x1="60" y1="40" x2="480" y2="40" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                        {/* Bars */}
                        <rect x="90" y="55" width="60" height="225" fill="#4F46E5" /> {/* US Dollar: 75.07% */}
                        <rect x="170" y="225" width="60" height="55" fill="#E11D48" /> {/* Pound Sterling: 18.38% */}
                        <rect x="250" y="266" width="60" height="14" fill="#16A34A" /> {/* Euro: 4.53% */}
                        <rect x="330" y="276" width="60" height="4" fill="#F59E42" /> {/* Swiss Franc: 1.07% */}
                        <rect x="410" y="278" width="60" height="2" fill="#6366F1" /> {/* Indian Rupee: 0.95% */}
                        {/* X-axis labels */}
                        <text x="120" y="300" textAnchor="middle" fontSize="10" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>US Dollar</text>
                        <text x="200" y="300" textAnchor="middle" fontSize="10" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Pound Sterling</text>
                        <text x="280" y="300" textAnchor="middle" fontSize="10" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Euro</text>
                        <text x="360" y="300" textAnchor="middle" fontSize="10" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Swiss Franc</text>
                        <text x="440" y="300" textAnchor="middle" fontSize="10" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Indian Rupee</text>
                        {/* Value labels */}
                        <text x="120" y="50" textAnchor="middle" fontSize="10" fontWeight="bold" style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}>75.07%</text>
                        <text x="200" y="220" textAnchor="middle" fontSize="10" fontWeight="bold" style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}>18.38%</text>
                        <text x="280" y="261" textAnchor="middle" fontSize="10" fontWeight="bold" style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}>4.53%</text>
                        <text x="360" y="271" textAnchor="middle" fontSize="10" fontWeight="bold" style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}>1.07%</text>
                        <text x="440" y="273" textAnchor="middle" fontSize="10" fontWeight="bold" style={{ fontFamily: branding.bodyFont, color: colorTheme.headingTextColor }}>0.95%</text>
                      </svg>
                    </div>
                  </div>
                )}

                {currencyDistributionChartType === "table" && (
                  <div className="mt-4 flex-1 min-h-0 overflow-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b text-xs text-gray-600">
                          <th className="pb-2 text-left font-normal" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>Currency</th>
                          <th className="pb-2 text-right font-normal" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>Allocation</th>
                          <th className="pb-2 text-right font-normal" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>Current Value</th>
                          <th className="pb-2 text-right font-normal" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>Absolute Return</th>
                          <th className="pb-2 text-right font-normal" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>MWR Contribution</th>
                        </tr>
                      </thead>
                      <tbody className="text-xs">
                        <tr className="border-b">
                          <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>US Dollar ($)</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>75.07%</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>$ 14.94M</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>$ 1.21M</td>
                          <td className="py-2 text-right text-green-600" style={{ fontFamily: branding.bodyFont, color: colorTheme.positiveValueColor }}>17.96%</td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Pound Sterling (£)</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>18.38%</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>$ 3.66M</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>- $ 36.84K</td>
                          <td className="py-2 text-right text-red-600" style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}>-0.54%</td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Euro (€)</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>4.53%</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>$ 902.53K</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>- $ 353.56K</td>
                          <td className="py-2 text-right text-red-600" style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}>-5.23%</td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Swiss Franc (Fr)</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>1.07%</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>$ 212.61K</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>- $ 202.67K</td>
                          <td className="py-2 text-right text-red-600" style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}>-3.00%</td>
                        </tr>
                        <tr className="border-b">
                          <td className="py-2" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>Indian Rupee (₹)</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>0.95%</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>$ 188.35K</td>
                          <td className="py-2 text-right" style={{ fontFamily: branding.bodyFont, color: colorTheme.bodyTextColor }}>- $ 24.63K</td>
                          <td className="py-2 text-right text-red-600" style={{ fontFamily: branding.bodyFont, color: colorTheme.negativeValueColor }}>-0.36%</td>
                        </tr>
                        <tr className="font-semibold">
                          <td className="pt-2" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>Total</td>
                          <td className="pt-2 text-right" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>100.00%</td>
                          <td className="pt-2 text-right" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>$ 19.90M</td>
                          <td className="pt-2 text-right" style={{ fontFamily: branding.headingFont, color: colorTheme.headingTextColor }}>$ 0.59M</td>
                          <td className="pt-2 text-right text-green-600" style={{ fontFamily: branding.headingFont, color: colorTheme.positiveValueColor }}>8.83%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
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

  // Get the header style based on global configuration
  const getHeaderStyle = () => {
    if (!headerFooter.showHeader) return { display: "none" }

    let justifyContent = "flex-start"
    if (headerFooter.headerStyle === "logo-center") {
      justifyContent = "center"
    } else if (headerFooter.headerStyle === "logo-right") {
      justifyContent = "flex-end"
    }

    let height = "40px"
    if (headerFooter.headerHeight === "small") {
      height = "30px"
    } else if (headerFooter.headerHeight === "large") {
      height = "50px"
    }

    return {
      borderBottom: headerFooter.headerBorder ? `1px solid ${colorTheme.mutedTextColor}` : "none",
      height,
      display: "flex",
      alignItems: "center",
      justifyContent,
      padding: "8px 0",
      color: colorTheme.bodyTextColor,
      fontFamily: branding.bodyFont,
    }
  }

  // Get the footer style based on global configuration
  const getFooterStyle = () => {
    if (!headerFooter.showFooter) return { display: "none" }

    let height = "40px"
    if (headerFooter.footerHeight === "small") {
      height = "30px"
    } else if (headerFooter.footerHeight === "large") {
      height = "50px"
    }

    return {
      borderTop: headerFooter.footerBorder ? `1px solid ${colorTheme.mutedTextColor}` : "none",
      height,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "8px 0",
      color: colorTheme.bodyTextColor,
      fontFamily: branding.bodyFont,
      position: "absolute" as const,
      bottom: `${layout.margins}px`,
      left: `${layout.margins}px`,
      right: `${layout.margins}px`,
    }
  }

  // Get page number text based on format
  const getPageNumberText = () => {
    switch (pagination.format) {
      case "standard":
        return `Page ${sectionIndex}`
      case "of-total":
        return `Page ${sectionIndex} of ${config.sections.filter((s) => s.enabled).length}`
      case "numeric":
        return `${sectionIndex}`
      default:
        return pagination.customFormat
          .replace("{page}", sectionIndex.toString())
          .replace("{total}", config.sections.filter((s) => s.enabled).length.toString())
    }
  }

  // Get page number position style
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

    return {
      width: `${width * scale}mm`,
      height: `${height * scale}mm`,
      padding: `${layout.margins}px`,
      backgroundColor: colorTheme.backgroundColor,
      margin: "0 auto",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      position: "relative" as const,
      minHeight: "600px",
      display: "flex",
      flexDirection: "column" as const,
    }
  }

  // Get section title based on section type
  const getSectionTitle = () => {
    if (!section) return ""

    // For other sections, show a placeholder title
    return (
      <div className="mb-4">
        <h2
          className="text-xl font-semibold"
          style={{
            fontFamily: branding.headingFont,
            color: colorTheme.headingTextColor,
          }}
        >
          {section.name}
        </h2>
        <div
          className="mt-1 h-px w-full"
          style={{
            backgroundColor: colorTheme.mutedTextColor,
            opacity: 0.3,
          }}
        ></div>
      </div>
    )
  }

  // Handle canvas click to deselect active component
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("section-content-area")) {
      setActiveComponent(null)
    }
  }

  return (
    <div className="h-full w-full">
      <Card className="h-full overflow-auto p-6">
        <div ref={canvasRef} style={getPageStyle()} className="rounded-lg border" onClick={handleCanvasClick}>
          {/* Header */}
          <div style={getHeaderStyle()}>
            {headerFooter.headerStyle === "logo-left" && (
              <>
                {branding.logo ? (
                  <img
                    src={branding.logo || "/placeholder.svg"}
                    alt="Company Logo"
                    className="h-6 w-auto object-contain"
                  />
                ) : (
                  <div className="h-6 w-6 rounded-sm bg-muted"></div>
                )}
                <div className="ml-auto h-4 w-24 rounded-sm bg-muted"></div>
              </>
            )}
            {headerFooter.headerStyle === "logo-center" && (
              <>
                {branding.logo ? (
                  <img
                    src={branding.logo || "/placeholder.svg"}
                    alt="Company Logo"
                    className="h-6 w-auto object-contain"
                  />
                ) : (
                  <div className="h-6 w-6 rounded-sm bg-muted"></div>
                )}
              </>
            )}
            {headerFooter.headerStyle === "logo-right" && (
              <>
                <div className="mr-auto h-4 w-24 rounded-sm bg-muted"></div>
                {branding.logo ? (
                  <img
                    src={branding.logo || "/placeholder.svg"}
                    alt="Company Logo"
                    className="h-6 w-auto object-contain"
                  />
                ) : (
                  <div className="h-6 w-6 rounded-sm bg-muted"></div>
                )}
              </>
            )}
          </div>

          {/* Content Area */}
          <div className="section-content-area flex-1 overflow-hidden py-4" onClick={handleCanvasClick}>
            {/* Section Title */}
            {getSectionTitle()}

            {/* Component Canvas */}
            <div className="relative h-full w-full">
              {components.length === 0 && (
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <Plus className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-muted-foreground">
                      Drag and drop components from the library to build this section
                    </p>
                  </div>
                </div>
              )}

              {components.map((component) => {
                const isActive = activeComponent === component.id
                const isDragging = dragInfoRef.current.isDragging && dragInfoRef.current.componentId === component.id
                const isResizing = dragInfoRef.current.isResizing && dragInfoRef.current.componentId === component.id

                return (
                  <div
                    key={component.id}
                    className={`component-wrapper ${isActive ? "active" : ""} ${isDragging ? "dragging" : ""} ${isResizing ? "resizing" : ""}`}
                    style={{
                      position: "absolute",
                      left: `${component.position.x}px`,
                      top: `${component.position.y}px`,
                      width: `${component.position.width}px`,
                      height: `${component.position.height}px`,
                      border: isActive ? `2px solid ${colorTheme.primaryColor}` : "1px solid transparent",
                      zIndex: isActive ? 10 : 1,
                      cursor: isDragging ? "move" : "pointer",
                      transition: isDragging || isResizing ? "none" : "border-color 0.2s ease",
                      boxShadow: isDragging || isResizing ? "0 4px 12px rgba(0, 0, 0, 0.15)" : "none",
                    }}
                    onClick={(e) => {
                      e.stopPropagation()
                      setActiveComponent(component.id)
                    }}
                    onMouseDown={(e) => {
                      // Allow direct dragging from anywhere on the component
                      if (isActive && e.button === 0) {
                        handleMouseDown(e, component.id, "drag")
                      }
                    }}
                  >
                    {/* Component Content */}
                    <div className="h-full w-full overflow-hidden">
                      {getComponentPreview(component.type, component)}
                    </div>

                    {/* Resize Handle - Only visible when active */}
                    {isActive && (
                      <div
                        className="absolute bottom-0 right-0 flex h-8 w-8 cursor-se-resize items-center justify-center rounded-bl bg-primary/10"
                        style={{
                          transform: "translate(50%, 50%)",
                        }}
                        onMouseDown={(e) => handleMouseDown(e, component.id, "resize")}
                      >
                        <CornerRightDown className="h-4 w-4" style={{ color: colorTheme.primaryColor }} />
                      </div>
                    )}

                    {/* Single Menu Button - Only visible when active */}
                    {isActive && (
                      <div className="absolute -right-2 -top-2">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6 rounded-full bg-background shadow-sm"
                            >
                              <MoreHorizontal className="h-3 w-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDuplicateComponent(component.id)
                              }}
                            >
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={(e) => {
                                e.stopPropagation()
                                handleRemoveComponent(component.id)
                              }}
                            >
                              <X className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    )}
                  </div>
                )
              })}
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
    </div>
  )
}
