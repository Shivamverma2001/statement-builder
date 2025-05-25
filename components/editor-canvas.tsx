import type React from "react"
import { AssetClassDistribution } from "./widgets/asset-class-distribution"
import { SubAssetDistribution } from "./widgets/sub-asset-distribution"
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
  CurrencyIcon as CurrencyDollar,
  Briefcase,
  FolderTree,
} from "lucide-react"

interface EditorCanvasProps {
  componentType: string
}

const getComponentIcon = (type: string) => {
  switch (type) {
    case "pie-chart":
      return <PieChart className="h-6 w-6" />
    case "bar-chart":
      return <BarChart3 className="h-6 w-6" />
    case "line-chart":
      return <LineChart className="h-6 w-6" />
    case "gauge-chart":
      return <Gauge className="h-6 w-6" />
    case "portfolio-value-net":
      return <Gauge className="h-6 w-6" />
    case "holdings-table":
    case "performance-table":
    case "transactions-table":
    case "allocation-table":
      return <Table className="h-6 w-6" />
    case "text-block":
      return <Text className="h-6 w-6" />
    case "image":
      return <ImageIcon className="h-6 w-6" />
    case "document":
      return <FileText className="h-6 w-6" />
    case "section":
    case "column":
    case "spacer":
      return <Layout className="h-6 w-6" />
    case "currency-distribution":
      return <CurrencyDollar className="h-6 w-6" />
    case "asset-class-distribution":
      return <Briefcase className="h-6 w-6" />
    case "sub-asset-distribution":
      return <FolderTree className="h-6 w-6" />
    default:
      return null
  }
}

const getComponentPreview = (type: string) => {
  switch (type) {
    case "pie-chart":
      return (
        <div className="flex h-40 w-full items-center justify-center rounded border border-dashed p-4">
          <div className="text-center">
            <PieChart className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm font-medium">Pie Chart</p>
            <p className="text-xs text-muted-foreground">Asset Allocation</p>
          </div>
        </div>
      )
    case "bar-chart":
      return (
        <div className="flex h-40 w-full items-center justify-center rounded border border-dashed p-4">
          <div className="text-center">
            <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm font-medium">Bar Chart</p>
            <p className="text-xs text-muted-foreground">Performance Comparison</p>
          </div>
        </div>
      )
    case "line-chart":
      return (
        <div className="flex h-40 w-full items-center justify-center rounded border border-dashed p-4">
          <div className="text-center">
            <LineChart className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm font-medium">Line Chart</p>
            <p className="text-xs text-muted-foreground">Historical Performance</p>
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
    case "holdings-table":
      return (
        <div className="w-full rounded border border-dashed p-4">
          <p className="mb-2 text-sm font-medium">Holdings Table</p>
          <div className="space-y-2">
            <div className="grid grid-cols-4 gap-2 rounded bg-muted p-2 text-xs font-medium">
              <div>Security</div>
              <div>Quantity</div>
              <div>Price</div>
              <div>Value</div>
            </div>
            {[1, 2, 3].map((i) => (
              <div key={i} className="grid grid-cols-4 gap-2 rounded p-2 text-xs">
                <div>Security {i}</div>
                <div>100</div>
                <div>$50.00</div>
                <div>$5,000.00</div>
              </div>
            ))}
          </div>
        </div>
      )
    case "text-block":
      return (
        <div className="w-full rounded border border-dashed p-4">
          <p className="text-sm font-medium">Text Block</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </p>
        </div>
      )
    case "currency-distribution":
      return (
        <div className="flex h-40 w-full items-center justify-center rounded border border-dashed p-4">
          <div className="text-center">
            <CurrencyDollar className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm font-medium">Currency Distribution</p>
            <p className="text-xs text-muted-foreground">Currency Allocation</p>
          </div>
        </div>
      )
    case "asset-class-distribution":
      return (
        <div className="flex h-40 w-full items-center justify-center rounded border border-dashed p-4">
          <div className="text-center">
            <Briefcase className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm font-medium">Asset Class Distribution</p>
            <p className="text-xs text-muted-foreground">Asset Class Allocation</p>
          </div>
        </div>
      )
    case "sub-asset-distribution":
      return <SubAssetDistribution />
    default:
      return (
        <div className="flex h-20 w-full items-center justify-center rounded border border-dashed">
          <div className="text-center">
            {getComponentIcon(type)}
            <p className="mt-2 text-xs">{type}</p>
          </div>
        </div>
      )
  }
}

const EditorCanvas: React.FC<EditorCanvasProps> = ({ componentType }) => {
  const renderComponent = () => {
    console.log("componentType", componentType)
    switch (componentType) {
      case "asset-class-distribution":
        return <AssetClassDistribution />
      case "sub-asset-distribution":
        return <SubAssetDistribution />
      default:
        return <div>Unknown Component</div>
    }
  }

  return <div>{renderComponent()}</div>
}

export default EditorCanvas
