"use client"

import { useState } from "react"
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Info, Clock } from "lucide-react"

// Asset class data
const assetClassData = [
  {
    name: "Equities",
    percentage: 79.69,
    currentValue: 15860000,
    absoluteReturn: 916830,
    contributionToMWR: 13.56,
    color: "#8B4513", // Brown
  },
  {
    name: "Fixed Income",
    percentage: 22.02,
    currentValue: 4380000,
    absoluteReturn: -319840,
    contributionToMWR: -2.45,
    color: "#CD853F", // Peru
  },
  {
    name: "Alternatives",
    percentage: 10.15,
    currentValue: 2030000,
    absoluteReturn: 145200,
    contributionToMWR: 1.87,
    color: "#D2B48C", // Tan
  },
  {
    name: "Cash & Equivalents",
    percentage: 5.32,
    currentValue: 1064000,
    absoluteReturn: 12500,
    contributionToMWR: 0.12,
    color: "#DEB887", // Burlywood
  },
  {
    name: "Real Estate",
    percentage: 7.82,
    currentValue: 1564000,
    absoluteReturn: 234500,
    contributionToMWR: 2.34,
    color: "#A0522D", // Sienna
  },
]

// Visualization types
type VisualizationType = "default" | "pie" | "bar" | "table"

export function AssetClassDistribution() {
  const [visualizationType, setVisualizationType] = useState<VisualizationType>("default")

  // Format currency values
  const formatCurrency = (value: number) => {
    if (Math.abs(value) >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`
    } else if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(2)}K`
    }
    return `$${value.toFixed(2)}`
  }

  // Render progress bar view (default)
  const renderProgressBarView = () => {
    return (
      <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
        {assetClassData.map((assetClass, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-lg text-gray-700">{assetClass.name}</span>
              <span className="text-lg font-semibold">{assetClass.percentage.toFixed(2)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="h-4 rounded-full"
                style={{
                  width: `${assetClass.percentage}%`,
                  backgroundColor: assetClass.color,
                }}
              ></div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <div>
                <div className="text-lg font-semibold">{formatCurrency(assetClass.currentValue)}</div>
                <div className="text-sm text-gray-500">Current Value</div>
              </div>
              <div className="text-right">
                <div
                  className={`text-lg font-semibold ${assetClass.absoluteReturn >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {assetClass.absoluteReturn >= 0 ? "" : "- "}
                  {formatCurrency(Math.abs(assetClass.absoluteReturn))}
                </div>
                <div className="text-sm text-gray-500">Absolute return</div>
              </div>
            </div>
            <div className="flex items-center mt-1">
              <span className="text-gray-700">Contribution to Portfolio MWR</span>
              <span
                className={`ml-auto px-2 py-1 rounded-md ${assetClass.contributionToMWR >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
              >
                {assetClass.contributionToMWR.toFixed(2)}%
              </span>
            </div>
            {index < assetClassData.length - 1 && <hr className="my-4 border-gray-200" />}
          </div>
        ))}
      </div>
    )
  }

  // Render pie chart view
  const renderPieChartView = () => {
    return (
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={assetClassData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              fill="#8884d8"
              dataKey="percentage"
              nameKey="name"
              label={({ name, percentage }) => `${name}: ${percentage.toFixed(2)}%`}
            >
              {assetClassData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => [`${value.toFixed(2)}%`, "Allocation"]}
              labelFormatter={(name) => `${name}`}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  // Render bar chart view
  const renderBarChartView = () => {
    return (
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={assetClassData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 60,
            }}
          >
            <Bar dataKey="percentage" fill="#8884d8">
              {assetClassData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
            <Tooltip
              formatter={(value: number) => [`${value.toFixed(2)}%`, "Allocation"]}
              labelFormatter={(name) => `${name}`}
            />
            <Legend />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  // Render table view
  const renderTableView = () => {
    return (
      <div className="max-h-[400px] overflow-y-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset Class</TableHead>
              <TableHead className="text-right">Allocation</TableHead>
              <TableHead className="text-right">Current Value</TableHead>
              <TableHead className="text-right">Absolute Return</TableHead>
              <TableHead className="text-right">Contribution to MWR</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assetClassData.map((assetClass, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{assetClass.name}</TableCell>
                <TableCell className="text-right">{assetClass.percentage.toFixed(2)}%</TableCell>
                <TableCell className="text-right">{formatCurrency(assetClass.currentValue)}</TableCell>
                <TableCell
                  className={`text-right ${assetClass.absoluteReturn >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {assetClass.absoluteReturn >= 0 ? "" : "- "}
                  {formatCurrency(Math.abs(assetClass.absoluteReturn))}
                </TableCell>
                <TableCell
                  className={`text-right ${assetClass.contributionToMWR >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {assetClass.contributionToMWR.toFixed(2)}%
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  }

  // Render the selected visualization
  const renderVisualization = () => {
    switch (visualizationType) {
      case "pie":
        return renderPieChartView()
      case "bar":
        return renderBarChartView()
      case "table":
        return renderTableView()
      default:
        return renderProgressBarView()
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-2xl font-bold">Asset Class Wise Distribution</h3>
          <Info className="h-5 w-5 text-gray-400 cursor-help" />
        </div>
        <div className="flex items-center gap-4">
          <Select value={visualizationType} onValueChange={(value) => setVisualizationType(value as VisualizationType)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="View as" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Progress Bar</SelectItem>
              <SelectItem value="pie">Pie Chart</SelectItem>
              <SelectItem value="bar">Bar Chart</SelectItem>
              <SelectItem value="table">Table</SelectItem>
            </SelectContent>
          </Select>
          <Clock className="h-5 w-5 text-gray-400" />
        </div>
      </div>
      {renderVisualization()}
    </div>
  )
}
