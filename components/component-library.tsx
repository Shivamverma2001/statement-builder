"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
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
  ChevronDown,
  TrendingUp,
  DollarSign,
  Wallet,
  TrendingDown,
  Clock,
  PieChartIcon,
  CurrencyIcon as CurrencyDollar,
  Briefcase,
  FolderTree,
} from "lucide-react"

interface ComponentLibraryProps {
  onSelectComponent: (componentType: string) => void
}

export function ComponentLibrary({ onSelectComponent }: ComponentLibraryProps) {
  console.log("onSelectComponent42", onSelectComponent)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-1">
          <Plus className="h-4 w-4" />
          <span>Add Widget</span>
          <ChevronDown className="ml-1 h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <ScrollArea className="h-[400px]">
          <div className="p-1">
            <DropdownMenuLabel>Charts</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => onSelectComponent("pie-chart")}>
                <PieChart className="mr-2 h-4 w-4" />
                <span>Pie Chart</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("bar-chart")}>
                <BarChart3 className="mr-2 h-4 w-4" />
                <span>Bar Chart</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("line-chart")}>
                <LineChart className="mr-2 h-4 w-4" />
                <span>Line Chart</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("portfolio-overtime")}>
                <Clock className="mr-2 h-4 w-4" />
                <span>Portfolio Overtime</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("asset-allocation")}>
                <PieChartIcon className="mr-2 h-4 w-4" />
                <span>Asset Allocation</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Tables</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => onSelectComponent("holdings-table")}>
                <Table className="mr-2 h-4 w-4" />
                <span>Holdings Table</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("performance-table")}>
                <Table className="mr-2 h-4 w-4" />
                <span>Performance Table</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("transactions-table")}>
                <Table className="mr-2 h-4 w-4" />
                <span>Transactions Table</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Metrics</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => onSelectComponent("kpi-card")}>
                <Gauge className="mr-2 h-4 w-4" />
                <span>KPI Card</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("portfolio-value-net")}>
                <Gauge className="mr-2 h-4 w-4" />
                <span>Portfolio Value (Net)</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("portfolio-value-gross")}>
                <DollarSign className="mr-2 h-4 w-4" />
                <span>Portfolio Value (Gross)</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("income-received")}>
                <Wallet className="mr-2 h-4 w-4" />
                <span>Income Received</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("absolute-return")}>
                <TrendingDown className="mr-2 h-4 w-4" />
                <span>Absolute Return</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("mwr")}>
                <TrendingUp className="mr-2 h-4 w-4" />
                <span>MWR</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("twr")}>
                <TrendingUp className="mr-2 h-4 w-4" />
                <span>TWR</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("performance-metric")}>
                <Gauge className="mr-2 h-4 w-4" />
                <span>Performance Metric</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("currency-distribution")}>
                <CurrencyDollar className="mr-2 h-4 w-4" />
                <span>Currency Wise Distribution</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("asset-class-distribution")}>
                <Briefcase className="mr-2 h-4 w-4" />
                <span>Asset Class Wise Distribution</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("sub-asset-distribution")}>
                <FolderTree className="mr-2 h-4 w-4" />
                <span>Sub Asset Wise Distribution</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Content</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => onSelectComponent("text-block")}>
                <Text className="mr-2 h-4 w-4" />
                <span>Text Block</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("image")}>
                <ImageIcon className="mr-2 h-4 w-4" />
                <span>Image</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("document")}>
                <FileText className="mr-2 h-4 w-4" />
                <span>Document</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Layout</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => onSelectComponent("section")}>
                <Layout className="mr-2 h-4 w-4" />
                <span>Section</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSelectComponent("spacer")}>
                <Layout className="mr-2 h-4 w-4" />
                <span>Spacer</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </div>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
