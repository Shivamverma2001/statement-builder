"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { ScrollArea } from "@/components/ui/scroll-area"
import { RepresentationSelector } from "@/components/representation-selector"
import { useState } from "react"

interface PropertiesPanelProps {
  selectedComponent: string | null
}

export function PropertiesPanel({ selectedComponent }: PropertiesPanelProps) {
  const [selectedRepresentation, setSelectedRepresentation] = useState("pie-chart")

  if (!selectedComponent) {
    return (
      <div className="flex h-full items-center justify-center text-center text-sm text-muted-foreground">
        <div>
          <p>No component selected</p>
          <p className="mt-1 text-xs">Select a component to edit its properties</p>
        </div>
      </div>
    )
  }

  const renderProperties = () => {
    switch (selectedComponent) {
      case "pie-chart":
        return (
          <ScrollArea className="h-[calc(100vh-12rem)]">
            <div className="space-y-4 pr-4">
              <div className="space-y-2">
                <Label htmlFor="chart-title">Chart Title</Label>
                <Input id="chart-title" defaultValue="Asset Allocation" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="data-source">Data Source</Label>
                <Select defaultValue="asset-allocation">
                  <SelectTrigger id="data-source">
                    <SelectValue placeholder="Select data source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asset-allocation">Asset Allocation</SelectItem>
                    <SelectItem value="sector-allocation">Sector Allocation</SelectItem>
                    <SelectItem value="geographic-allocation">Geographic Allocation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <RepresentationSelector
                  dataType="asset-allocation"
                  selected={selectedRepresentation}
                  onSelect={setSelectedRepresentation}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="chart-type">Chart Type</Label>
                <Select defaultValue="pie">
                  <SelectTrigger id="chart-type">
                    <SelectValue placeholder="Select chart type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pie">Pie</SelectItem>
                    <SelectItem value="donut">Donut</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-legend">Show Legend</Label>
                  <Switch id="show-legend" defaultChecked />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-labels">Show Labels</Label>
                  <Switch id="show-labels" defaultChecked />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-percentages">Show Percentages</Label>
                  <Switch id="show-percentages" defaultChecked />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Chart Size</Label>
                <Slider defaultValue={[50]} max={100} step={10} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color-scheme">Color Scheme</Label>
                <Select defaultValue="default">
                  <SelectTrigger id="color-scheme">
                    <SelectValue placeholder="Select color scheme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="pastel">Pastel</SelectItem>
                    <SelectItem value="monochrome">Monochrome</SelectItem>
                    <SelectItem value="brand">Brand Colors</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </ScrollArea>
        )
      case "holdings-table":
        return (
          <ScrollArea className="h-[calc(100vh-12rem)]">
            <div className="space-y-4 pr-4">
              <div className="space-y-2">
                <Label htmlFor="table-title">Table Title</Label>
                <Input id="table-title" defaultValue="Holdings" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="data-source">Data Source</Label>
                <Select defaultValue="current-holdings">
                  <SelectTrigger id="data-source">
                    <SelectValue placeholder="Select data source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current-holdings">Current Holdings</SelectItem>
                    <SelectItem value="top-holdings">Top 10 Holdings</SelectItem>
                    <SelectItem value="fixed-income">Fixed Income Holdings</SelectItem>
                    <SelectItem value="equity">Equity Holdings</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <RepresentationSelector
                  dataType="holdings"
                  selected={selectedRepresentation}
                  onSelect={setSelectedRepresentation}
                />
              </div>
              <div className="space-y-2">
                <Label>Columns</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="col-security">Security</Label>
                    <Switch id="col-security" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="col-quantity">Quantity</Label>
                    <Switch id="col-quantity" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="col-price">Price</Label>
                    <Switch id="col-price" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="col-value">Value</Label>
                    <Switch id="col-value" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="col-allocation">% of Portfolio</Label>
                    <Switch id="col-allocation" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="col-gain-loss">Gain/Loss</Label>
                    <Switch id="col-gain-loss" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="row-limit">Row Limit</Label>
                <Select defaultValue="10">
                  <SelectTrigger id="row-limit">
                    <SelectValue placeholder="Select row limit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="all">All</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-totals">Show Totals</Label>
                  <Switch id="show-totals" defaultChecked />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="alternating-rows">Alternating Row Colors</Label>
                  <Switch id="alternating-rows" defaultChecked />
                </div>
              </div>
            </div>
          </ScrollArea>
        )
      case "text-block":
        return (
          <ScrollArea className="h-[calc(100vh-12rem)]">
            <div className="space-y-4 pr-4">
              <div className="space-y-2">
                <Label htmlFor="text-content">Content</Label>
                <textarea
                  id="text-content"
                  className="h-32 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="text-style">Text Style</Label>
                <Select defaultValue="normal">
                  <SelectTrigger id="text-style">
                    <SelectValue placeholder="Select text style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="heading">Heading</SelectItem>
                    <SelectItem value="subheading">Subheading</SelectItem>
                    <SelectItem value="caption">Caption</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="font-size">Font Size</Label>
                <Select defaultValue="medium">
                  <SelectTrigger id="font-size">
                    <SelectValue placeholder="Select font size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="text-align">Text Alignment</Label>
                <Select defaultValue="left">
                  <SelectTrigger id="text-align">
                    <SelectValue placeholder="Select text alignment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="left">Left</SelectItem>
                    <SelectItem value="center">Center</SelectItem>
                    <SelectItem value="right">Right</SelectItem>
                    <SelectItem value="justify">Justify</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="text-bold">Bold</Label>
                  <Switch id="text-bold" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="text-italic">Italic</Label>
                  <Switch id="text-italic" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="text-underline">Underline</Label>
                  <Switch id="text-underline" />
                </div>
              </div>
            </div>
          </ScrollArea>
        )
      case "kpi-card":
        return (
          <ScrollArea className="h-[calc(100vh-12rem)]">
            <div className="space-y-4 pr-4">
              <div className="space-y-2">
                <Label htmlFor="metric-title">Metric Title</Label>
                <Input id="metric-title" defaultValue="Portfolio Value" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="data-source">Data Source</Label>
                <Select defaultValue="portfolio-value">
                  <SelectTrigger id="data-source">
                    <SelectValue placeholder="Select data source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="portfolio-value">Portfolio Value</SelectItem>
                    <SelectItem value="net-contribution">Net Contribution</SelectItem>
                    <SelectItem value="total-gain">Total Gain</SelectItem>
                    <SelectItem value="income-received">Income Received</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="display-format">Display Format</Label>
                <Select defaultValue="currency">
                  <SelectTrigger id="display-format">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="currency">Currency ($)</SelectItem>
                    <SelectItem value="percentage">Percentage (%)</SelectItem>
                    <SelectItem value="number">Number</SelectItem>
                    <SelectItem value="decimal">Decimal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="size">Size</Label>
                <Select defaultValue="medium">
                  <SelectTrigger id="size">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-change">Show Change</Label>
                  <Switch id="show-change" defaultChecked />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-icon">Show Icon</Label>
                  <Switch id="show-icon" defaultChecked />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="comparison-period">Comparison Period</Label>
                <Select defaultValue="previous-quarter">
                  <SelectTrigger id="comparison-period">
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="previous-day">Previous Day</SelectItem>
                    <SelectItem value="previous-week">Previous Week</SelectItem>
                    <SelectItem value="previous-month">Previous Month</SelectItem>
                    <SelectItem value="previous-quarter">Previous Quarter</SelectItem>
                    <SelectItem value="previous-year">Previous Year</SelectItem>
                    <SelectItem value="ytd">Year to Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </ScrollArea>
        )

      case "performance-metric":
        return (
          <ScrollArea className="h-[calc(100vh-12rem)]">
            <div className="space-y-4 pr-4">
              <div className="space-y-2">
                <Label htmlFor="metric-title">Metric Title</Label>
                <Input id="metric-title" defaultValue="Performance" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="data-source">Data Source</Label>
                <Select defaultValue="time-weighted-return">
                  <SelectTrigger id="data-source">
                    <SelectValue placeholder="Select data source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="time-weighted-return">Time Weighted Return</SelectItem>
                    <SelectItem value="money-weighted-return">Money Weighted Return</SelectItem>
                    <SelectItem value="absolute-return">Absolute Return</SelectItem>
                    <SelectItem value="relative-return">Relative Return</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <RepresentationSelector
                  dataType="performance"
                  selected={selectedRepresentation}
                  onSelect={setSelectedRepresentation}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time-period">Time Period</Label>
                <Select defaultValue="quarter">
                  <SelectTrigger id="time-period">
                    <SelectValue placeholder="Select time period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mtd">Month to Date</SelectItem>
                    <SelectItem value="qtd">Quarter to Date</SelectItem>
                    <SelectItem value="ytd">Year to Date</SelectItem>
                    <SelectItem value="1m">1 Month</SelectItem>
                    <SelectItem value="3m">3 Months</SelectItem>
                    <SelectItem value="6m">6 Months</SelectItem>
                    <SelectItem value="1y">1 Year</SelectItem>
                    <SelectItem value="3y">3 Years</SelectItem>
                    <SelectItem value="5y">5 Years</SelectItem>
                    <SelectItem value="10y">10 Years</SelectItem>
                    <SelectItem value="inception">Since Inception</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="display-format">Display Format</Label>
                <Select defaultValue="percentage">
                  <SelectTrigger id="display-format">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage (%)</SelectItem>
                    <SelectItem value="decimal">Decimal</SelectItem>
                    <SelectItem value="currency">Currency ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-benchmark">Show Benchmark</Label>
                  <Switch id="show-benchmark" defaultChecked />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="benchmark">Benchmark</Label>
                <Select defaultValue="sp500">
                  <SelectTrigger id="benchmark">
                    <SelectValue placeholder="Select benchmark" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sp500">S&P 500</SelectItem>
                    <SelectItem value="russell2000">Russell 2000</SelectItem>
                    <SelectItem value="msci-world">MSCI World</SelectItem>
                    <SelectItem value="msci-em">MSCI Emerging Markets</SelectItem>
                    <SelectItem value="barclays-agg">Barclays Aggregate Bond</SelectItem>
                    <SelectItem value="custom">Custom Benchmark</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-annualized">Show Annualized</Label>
                  <Switch id="show-annualized" defaultChecked />
                </div>
              </div>
            </div>
          </ScrollArea>
        )

      case "risk-metrics-table":
        return (
          <ScrollArea className="h-[calc(100vh-12rem)]">
            <div className="space-y-4 pr-4">
              <div className="space-y-2">
                <Label htmlFor="table-title">Table Title</Label>
                <Input id="table-title" defaultValue="Risk Metrics" />
              </div>
              <div className="space-y-2">
                <RepresentationSelector
                  dataType="risk"
                  selected={selectedRepresentation}
                  onSelect={setSelectedRepresentation}
                />
              </div>
              <div className="space-y-2">
                <Label>Metrics</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-volatility">Volatility</Label>
                    <Switch id="metric-volatility" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-sharpe">Sharpe Ratio</Label>
                    <Switch id="metric-sharpe" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-sortino">Sortino Ratio</Label>
                    <Switch id="metric-sortino" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-beta">Beta</Label>
                    <Switch id="metric-beta" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-alpha">Alpha</Label>
                    <Switch id="metric-alpha" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-max-drawdown">Maximum Drawdown</Label>
                    <Switch id="metric-max-drawdown" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-r-squared">R-Squared</Label>
                    <Switch id="metric-r-squared" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-tracking-error">Tracking Error</Label>
                    <Switch id="metric-tracking-error" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="metric-information-ratio">Information Ratio</Label>
                    <Switch id="metric-information-ratio" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="time-period">Time Period</Label>
                <Select defaultValue="3y">
                  <SelectTrigger id="time-period">
                    <SelectValue placeholder="Select time period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1y">1 Year</SelectItem>
                    <SelectItem value="3y">3 Years</SelectItem>
                    <SelectItem value="5y">5 Years</SelectItem>
                    <SelectItem value="10y">10 Years</SelectItem>
                    <SelectItem value="inception">Since Inception</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-benchmark">Show Benchmark</Label>
                  <Switch id="show-benchmark" defaultChecked />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="benchmark">Benchmark</Label>
                <Select defaultValue="sp500">
                  <SelectTrigger id="benchmark">
                    <SelectValue placeholder="Select benchmark" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sp500">S&P 500</SelectItem>
                    <SelectItem value="russell2000">Russell 2000</SelectItem>
                    <SelectItem value="msci-world">MSCI World</SelectItem>
                    <SelectItem value="msci-em">MSCI Emerging Markets</SelectItem>
                    <SelectItem value="barclays-agg">Barclays Aggregate Bond</SelectItem>
                    <SelectItem value="custom">Custom Benchmark</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </ScrollArea>
        )
      default:
        return (
          <div className="flex h-full items-center justify-center text-center text-sm text-muted-foreground">
            <div>
              <p>Properties for {selectedComponent}</p>
              <p className="mt-1 text-xs">Edit component properties here</p>
            </div>
          </div>
        )
    }
  }

  return (
    <Tabs defaultValue="properties">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="properties">Properties</TabsTrigger>
        <TabsTrigger value="styles">Styles</TabsTrigger>
      </TabsList>
      <TabsContent value="properties" className="mt-4">
        {renderProperties()}
      </TabsContent>
      <TabsContent value="styles" className="mt-4">
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="space-y-4 pr-4">
            <div className="space-y-2">
              <Label htmlFor="background-color">Background Color</Label>
              <Select defaultValue="transparent">
                <SelectTrigger id="background-color">
                  <SelectValue placeholder="Select background color" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="transparent">Transparent</SelectItem>
                  <SelectItem value="white">White</SelectItem>
                  <SelectItem value="light-gray">Light Gray</SelectItem>
                  <SelectItem value="brand">Brand Color</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="border-style">Border Style</Label>
              <Select defaultValue="none">
                <SelectTrigger id="border-style">
                  <SelectValue placeholder="Select border style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="solid">Solid</SelectItem>
                  <SelectItem value="dashed">Dashed</SelectItem>
                  <SelectItem value="dotted">Dotted</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Padding</Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="padding-vertical" className="text-xs">
                    Vertical
                  </Label>
                  <Select defaultValue="medium">
                    <SelectTrigger id="padding-vertical">
                      <SelectValue placeholder="Select padding" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="padding-horizontal" className="text-xs">
                    Horizontal
                  </Label>
                  <Select defaultValue="medium">
                    <SelectTrigger id="padding-horizontal">
                      <SelectValue placeholder="Select padding" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Margin</Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="margin-vertical" className="text-xs">
                    Vertical
                  </Label>
                  <Select defaultValue="medium">
                    <SelectTrigger id="margin-vertical">
                      <SelectValue placeholder="Select margin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="margin-horizontal" className="text-xs">
                    Horizontal
                  </Label>
                  <Select defaultValue="none">
                    <SelectTrigger id="margin-horizontal">
                      <SelectValue placeholder="Select margin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </TabsContent>
    </Tabs>
  )
}
