"use client"

import { useState } from "react"
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Info, Clock } from "lucide-react"

// Sub Asset class data
const subAssetClassData = [
  {
    name: "Listed Equities",
    percentage: 68.35,
    currentValue: 13610000,
    absoluteReturn: 1450000,
    contributionToMWR: 21.41,
    color: "#8B4513", // Brown
  },
  {
    name: "Bonds",
    percentage: 21.12,
    currentValue: 4200000,
    absoluteReturn: -323850,
    contributionToMWR: -4.79,
    color: "#CD853F", // Peru
  },
  {
    name: "Equity Structured Products",
    percentage: 7.20,
    currentValue: 1430000,
    absoluteReturn: -503560,
    contributionToMWR: -7.45,
    color: "#D2B48C", // Tan
  },
  {
    name: "Equity Funds",
    percentage: 4.14,
    currentValue: 824000,
    absoluteReturn: -27340,
    contributionToMWR: -0.40,
    color: "#DEB887", // Burlywood
  },
  {
    name: "Fixed Income Funds",
    percentage: 0.90,
    currentValue: 179670,
    absoluteReturn: 4010,
    contributionToMWR: 0.06,
    color: "#A0522D", // Sienna
  },
  {
    name: "Current Accounts",
    percentage: 0.59,
    currentValue: 116550,
    absoluteReturn: 0,
    contributionToMWR: 0.00,
    color: "#8B4513", // Brown
  },
  {
    name: "Loans",
    percentage: -2.30,
    currentValue: -457870,
    absoluteReturn: 0,
    contributionToMWR: 0.00,
    color: "#CD853F", // Peru
  },
]

// Visualization types
type VisualizationType = "default" | "pie" | "bar" | "table"

export function SubAssetDistribution() {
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
        {subAssetClassData.map((subAssetClass, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-lg text-gray-700">{subAssetClass.name}</span>
              <span className="text-lg font-semibold">{subAssetClass.percentage.toFixed(2)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="h-4 rounded-full"
                style={{
                  width: `${subAssetClass.percentage}%`,
                  backgroundColor: subAssetClass.color,
                }}
              ></div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <div>
                <div className="text-lg font-semibold">{formatCurrency(subAssetClass.currentValue)}</div>
                <div className="text-sm text-gray-500">Current Value</div>
              </div>
              <div className="text-right">
                <div
                  className={`text-lg font-semibold ${subAssetClass.absoluteReturn >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {subAssetClass.absoluteReturn >= 0 ? "" : "- "}
                  {formatCurrency(Math.abs(subAssetClass.absoluteReturn))}
                </div>
                <div className="text-sm text-gray-500">Absolute return</div>
              </div>
            </div>
            <div className="flex items-center mt-1">
              <span className="text-gray-700">Contribution to Portfolio MWR</span>
              <span
                className={`ml-auto px-2 py-1 rounded-md ${subAssetClass.contributionToMWR >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
              >
                {subAssetClass.contributionToMWR.toFixed(2)}%
              </span>
            </div>
            {index < subAssetClassData.length - 1 && <hr className="my-4 border-gray-200" />}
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
              data={subAssetClassData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              fill="#8884d8"
              dataKey="percentage"
              nameKey="name"
              label={({ name, percentage }) => `${name}: ${percentage.toFixed(2)}%`}
            >
              {subAssetClassData.map((entry, index) => (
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
            data={subAssetClassData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 60,
            }}
          >
            <Bar dataKey="percentage" fill="#8884d8">
              {subAssetClassData.map((entry, index) => (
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
              <TableHead>Sub Asset Class</TableHead>
              <TableHead className="text-right">Allocation</TableHead>
              <TableHead className="text-right">Current Value</TableHead>
              <TableHead className="text-right">Absolute Return</TableHead>
              <TableHead className="text-right">Contribution to MWR</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subAssetClassData.map((subAssetClass, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{subAssetClass.name}</TableCell>
                <TableCell className="text-right">{subAssetClass.percentage.toFixed(2)}%</TableCell>
                <TableCell className="text-right">{formatCurrency(subAssetClass.currentValue)}</TableCell>
                <TableCell
                  className={`text-right ${subAssetClass.absoluteReturn >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {subAssetClass.absoluteReturn >= 0 ? "" : "- "}
                  {formatCurrency(Math.abs(subAssetClass.absoluteReturn))}
                </TableCell>
                <TableCell
                  className={`text-right ${subAssetClass.contributionToMWR >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {subAssetClass.contributionToMWR.toFixed(2)}%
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
          <h3 className="text-2xl font-bold">Sub Asset Class Wise Distribution</h3>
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
