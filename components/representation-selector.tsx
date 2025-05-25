"use client"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { PieChart, BarChart3, LineChart, Table, Gauge } from "lucide-react"

interface RepresentationSelectorProps {
  dataType: string
  onSelect: (representation: string) => void
  selected: string
}

export function RepresentationSelector({ dataType, onSelect, selected }: RepresentationSelectorProps) {
  // Different representation options based on data type
  const getRepresentationOptions = () => {
    switch (dataType) {
      case "asset-allocation":
        return [
          { id: "pie-chart", name: "Pie Chart", icon: PieChart },
          { id: "bar-chart", name: "Bar Chart", icon: BarChart3 },
          { id: "table", name: "Table", icon: Table },
          { id: "kpi-card", name: "KPI Cards", icon: Gauge },
        ]
      case "performance":
        return [
          { id: "line-chart", name: "Line Chart", icon: LineChart },
          { id: "bar-chart", name: "Bar Chart", icon: BarChart3 },
          { id: "table", name: "Table", icon: Table },
          { id: "kpi-card", name: "KPI Cards", icon: Gauge },
        ]
      case "holdings":
        return [
          { id: "table", name: "Table", icon: Table },
          { id: "bar-chart", name: "Bar Chart", icon: BarChart3 },
          { id: "pie-chart", name: "Pie Chart", icon: PieChart },
        ]
      case "risk":
        return [
          { id: "table", name: "Table", icon: Table },
          { id: "gauge-chart", name: "Gauge Chart", icon: Gauge },
          { id: "line-chart", name: "Line Chart", icon: LineChart },
        ]
      default:
        return [
          { id: "table", name: "Table", icon: Table },
          { id: "pie-chart", name: "Pie Chart", icon: PieChart },
          { id: "bar-chart", name: "Bar Chart", icon: BarChart3 },
          { id: "line-chart", name: "Line Chart", icon: LineChart },
          { id: "kpi-card", name: "KPI Cards", icon: Gauge },
        ]
    }
  }

  const options = getRepresentationOptions()

  return (
    <div className="space-y-3">
      <Label>Representation</Label>
      <RadioGroup value={selected} onValueChange={onSelect} className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <div key={option.id}>
            <RadioGroupItem value={option.id} id={option.id} className="peer sr-only" />
            <Label
              htmlFor={option.id}
              className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
            >
              <option.icon className="mb-2 h-6 w-6" />
              {option.name}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}
