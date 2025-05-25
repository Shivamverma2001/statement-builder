"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import {
  ChevronDown,
  ChevronRight,
  GripVertical,
  Eye,
  EyeOff,
  PieChart,
  BarChart3,
  Table,
  Text,
  Gauge,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface TemplateStructureProps {
  onSelectComponent: (component: string) => void
}

export function TemplateStructure({ onSelectComponent }: TemplateStructureProps) {
  const sections = [
    {
      id: "header",
      name: "Header",
      expanded: true,
      visible: true,
      components: [
        { id: "title", name: "Title", type: "text-block", visible: true },
        { id: "subtitle", name: "Subtitle", type: "text-block", visible: true },
        { id: "client-info", name: "Client Information", type: "text-block", visible: true },
      ],
    },
    {
      id: "summary",
      name: "Portfolio Summary",
      expanded: true,
      visible: true,
      components: [
        { id: "portfolio-value", name: "Portfolio Value", type: "kpi-card", visible: true },
        { id: "performance-summary", name: "Performance Summary", type: "performance-metric", visible: true },
        { id: "asset-allocation", name: "Asset Allocation", type: "pie-chart", visible: true },
      ],
    },
    {
      id: "performance",
      name: "Performance Analysis",
      expanded: false,
      visible: true,
      components: [
        { id: "performance-chart", name: "Performance Chart", type: "line-chart", visible: true },
        { id: "benchmark-comparison", name: "Benchmark Comparison", type: "bar-chart", visible: true },
        { id: "performance-table", name: "Performance Table", type: "performance-table", visible: true },
      ],
    },
    {
      id: "allocation",
      name: "Asset Allocation",
      expanded: false,
      visible: true,
      components: [
        { id: "asset-class-allocation", name: "Asset Class Allocation", type: "pie-chart", visible: true },
        { id: "sector-allocation", name: "Sector Allocation", type: "pie-chart", visible: true },
        { id: "geographic-allocation", name: "Geographic Allocation", type: "pie-chart", visible: true },
        { id: "allocation-table", name: "Allocation Table", type: "allocation-table", visible: true },
      ],
    },
    {
      id: "holdings",
      name: "Investment Holdings",
      expanded: false,
      visible: true,
      components: [
        { id: "holdings-summary", name: "Holdings Summary", type: "kpi-card", visible: true },
        { id: "top-holdings", name: "Top Holdings", type: "holdings-table", visible: true },
        { id: "holdings-by-asset-class", name: "Holdings by Asset Class", type: "holdings-table", visible: true },
      ],
    },
    {
      id: "risk",
      name: "Risk Analysis",
      expanded: false,
      visible: true,
      components: [
        { id: "risk-metrics", name: "Risk Metrics", type: "risk-metrics-table", visible: true },
        { id: "volatility-chart", name: "Volatility Chart", type: "line-chart", visible: true },
        { id: "risk-return-scatter", name: "Risk-Return Analysis", type: "scatter-chart", visible: true },
      ],
    },
    {
      id: "transactions",
      name: "Transactions",
      expanded: false,
      visible: true,
      components: [{ id: "transactions-table", name: "Transactions Table", type: "transactions-table", visible: true }],
    },
    {
      id: "footer",
      name: "Footer",
      expanded: false,
      visible: true,
      components: [
        { id: "disclaimer", name: "Disclaimer", type: "text-block", visible: true },
        { id: "page-number", name: "Page Number", type: "text-block", visible: true },
      ],
    },
  ]

  const getComponentIcon = (type: string) => {
    switch (type) {
      case "pie-chart":
        return <PieChart className="h-4 w-4" />
      case "bar-chart":
      case "scatter-chart":
        return <BarChart3 className="h-4 w-4" />
      case "line-chart":
      case "area-chart":
        return <BarChart3 className="h-4 w-4" />
      case "holdings-table":
      case "performance-table":
      case "transactions-table":
      case "allocation-table":
      case "benchmark-table":
      case "risk-metrics-table":
        return <Table className="h-4 w-4" />
      case "kpi-card":
      case "performance-metric":
      case "allocation-percentage":
      case "risk-indicator":
      case "return-metric":
        return <Gauge className="h-4 w-4" />
      case "text-block":
        return <Text className="h-4 w-4" />
      default:
        return <Text className="h-4 w-4" />
    }
  }

  return (
    <ScrollArea className="h-[calc(100vh-10rem)]">
      <div className="space-y-1">
        {sections.map((section) => (
          <div key={section.id} className="space-y-1">
            <div
              className={cn(
                "flex items-center rounded-md px-2 py-1.5 hover:bg-muted/50",
                section.expanded && "bg-muted/50",
              )}
            >
              <button className="mr-1 h-4 w-4 shrink-0">
                {section.expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
              <GripVertical className="mr-2 h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{section.name}</span>
              <div className="ml-auto flex items-center gap-1">
                {section.visible ? (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            </div>
            {section.expanded && (
              <div className="ml-6 space-y-1">
                {section.components.map((component) => (
                  <div
                    key={component.id}
                    className="flex cursor-pointer items-center rounded-md px-2 py-1.5 hover:bg-muted/50"
                    onClick={() => onSelectComponent(component.type)}
                  >
                    <GripVertical className="mr-2 h-4 w-4 text-muted-foreground" />
                    {getComponentIcon(component.type)}
                    <span className="ml-2 text-sm">{component.name}</span>
                    <div className="ml-auto flex items-center gap-1">
                      {component.visible ? (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
