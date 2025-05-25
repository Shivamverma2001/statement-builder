"use client"

import { useState } from "react"
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Info, Clock } from "lucide-react"

// Sample currency data
const currencyData = [
  {
    name: "US Dollar",
    symbol: "$",
    percentage: 75.07,
    currentValue: 14940000,
    absoluteReturn: 1210000,
    contributionToMWR: 17.96,
    color: "#4F46E5", // Indigo
  },
  {
    name: "Pound Sterling",
    symbol: "£",
    percentage: 18.38,
    currentValue: 3660000,
    absoluteReturn: -36840,
    contributionToMWR: -0.54,
    color: "#E11D48", // Red
  },
  {
    name: "Euro",
    symbol: "€",
    percentage: 4.53,
    currentValue: 902530,
    absoluteReturn: -353560,
    contributionToMWR: -5.23,
    color: "#16A34A", // Green
  },
  {
    name: "Swiss Franc",
    symbol: "Fr",
    percentage: 1.07,
    currentValue: 212610,
    absoluteReturn: -202670,
    contributionToMWR: -3.00,
    color: "#6366F1", // Blue
  },
  {
    name: "Indian Rupee",
    symbol: "₹",
    percentage: 0.95,
    currentValue: 188350,
    absoluteReturn: -24630,
    contributionToMWR: -0.36,
    color: "#F59E42", // Orange
  },
]

type VisualizationType = "default" | "pie" | "bar" | "table"

export function CurrencyDistribution() {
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
        {currencyData.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-lg text-gray-700">{item.symbol} {item.name}</span>
              <span className="text-lg font-semibold">{item.percentage.toFixed(2)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="h-4 rounded-full"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.color,
                }}
              ></div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <div>
                <div className="text-lg font-semibold">{item.symbol}${formatCurrency(item.currentValue)}</div>
                <div className="text-sm text-gray-500">Current Value</div>
              </div>
              <div className="text-right">
                <div
                  className={`text-lg font-semibold ${item.absoluteReturn >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {item.absoluteReturn >= 0 ? "" : "- "}
                  {item.symbol}${formatCurrency(Math.abs(item.absoluteReturn))}
                </div>
                <div className="text-sm text-gray-500">Absolute return</div>
              </div>
            </div>
            <div className="flex items-center mt-1">
              <span className="text-gray-700">Contribution to Portfolio MWR</span>
              <span
                className={`ml-auto px-2 py-1 rounded-md ${item.contributionToMWR >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
              >
                {item.contributionToMWR.toFixed(2)}%
              </span>
            </div>
            {index < currencyData.length - 1 && <hr className="my-4 border-gray-200" />}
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
              data={currencyData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              fill="#8884d8"
              dataKey="percentage"
              nameKey="name"
              label={({ name, percentage }) => `${name}: ${percentage.toFixed(2)}%`}
            >
              {currencyData.map((entry, index) => (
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
            data={currencyData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 60,
            }}
          >
            <Bar dataKey="percentage" fill="#8884d8">
              {currencyData.map((entry, index) => (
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
              <TableHead>Currency</TableHead>
              <TableHead className="text-right">Allocation</TableHead>
              <TableHead className="text-right">Current Value</TableHead>
              <TableHead className="text-right">Absolute Return</TableHead>
              <TableHead className="text-right">Contribution to MWR</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currencyData.map((item, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{item.symbol} {item.name}</TableCell>
                <TableCell className="text-right">{item.percentage.toFixed(2)}%</TableCell>
                <TableCell className="text-right">{item.symbol}${formatCurrency(item.currentValue)}</TableCell>
                <TableCell
                  className={`text-right ${item.absoluteReturn >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {item.absoluteReturn >= 0 ? "" : "- "}
                  {item.symbol}${formatCurrency(Math.abs(item.absoluteReturn))}
                </TableCell>
                <TableCell
                  className={`text-right ${item.contributionToMWR >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {item.contributionToMWR.toFixed(2)}%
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
          <h3 className="text-2xl font-bold">Currency Wise Distribution</h3>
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