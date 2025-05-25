"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, LineChart, ArrowUp } from "lucide-react"

export function DashboardPreview() {
  return (
    <div className="w-full overflow-hidden rounded-lg border">
      <div className="bg-white p-6">
        <div className="mb-6 space-y-2">
          <h2 className="text-2xl font-bold">Quarterly Portfolio Performance</h2>
          <p className="text-sm text-muted-foreground">Q1 2024 | David Beckham | Account #12345</p>
        </div>

        <div className="mb-8 space-y-4">
          <h3 className="text-lg font-semibold">Portfolio Summary</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Portfolio Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$19.91M</div>
                <div className="mt-1 flex items-center text-xs">
                  <ArrowUp className="mr-1 h-3 w-3 text-green-500" />
                  <span className="text-green-500">+3.1%</span>
                  <span className="ml-1 text-muted-foreground">from last quarter</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Time Weighted Return</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+3.25%</div>
                <div className="mt-1 flex items-center text-xs">
                  <ArrowUp className="mr-1 h-3 w-3 text-green-500" />
                  <span className="text-green-500">+1.2%</span>
                  <span className="ml-1 text-muted-foreground">vs benchmark</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Money Weighted Return</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+8.83%</div>
                <div className="mt-1 flex items-center text-xs">
                  <ArrowUp className="mr-1 h-3 w-3 text-green-500" />
                  <span className="text-green-500">+2.4%</span>
                  <span className="ml-1 text-muted-foreground">from last quarter</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-8 space-y-4">
          <h3 className="text-lg font-semibold">Asset Allocation</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Asset Class Distribution</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <div className="relative h-48 w-48">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PieChart className="h-full w-full text-muted-foreground opacity-10" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <div className="text-xs text-muted-foreground">Asset Allocation</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Asset Class Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="mr-2 h-3 w-3 rounded-full bg-blue-500"></div>
                      <span className="text-sm">Equities</span>
                    </div>
                    <span className="text-sm font-medium">78.69%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="mr-2 h-3 w-3 rounded-full bg-green-500"></div>
                      <span className="text-sm">Fixed Income</span>
                    </div>
                    <span className="text-sm font-medium">22.02%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="mr-2 h-3 w-3 rounded-full bg-yellow-500"></div>
                      <span className="text-sm">Cash</span>
                    </div>
                    <span className="text-sm font-medium">2.84%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-8 space-y-4">
          <h3 className="text-lg font-semibold">Performance Analysis</h3>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Historical Performance</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <div className="flex h-full items-center justify-center">
                <LineChart className="h-full w-full text-muted-foreground opacity-10" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 space-y-4">
          <h3 className="text-lg font-semibold">Risk Adjusted Performance</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Annualized Return</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">22.73%</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Annualized Volatility</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">15.09%</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Sharpe Ratio</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.41</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Investment Holdings</h3>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Top Holdings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="border-b text-left text-sm font-medium text-muted-foreground">
                      <th className="pb-2">Security</th>
                      <th className="pb-2">Quantity</th>
                      <th className="pb-2">Price</th>
                      <th className="pb-2">Value</th>
                      <th className="pb-2">% of Portfolio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        name: "Apple Inc.",
                        quantity: "1,500",
                        price: "$175.34",
                        value: "$263,010",
                        percentage: "12.4%",
                      },
                      {
                        name: "Microsoft Corp.",
                        quantity: "950",
                        price: "$325.76",
                        value: "$309,472",
                        percentage: "14.6%",
                      },
                      {
                        name: "Amazon.com Inc.",
                        quantity: "600",
                        price: "$178.35",
                        value: "$107,010",
                        percentage: "5.1%",
                      },
                      {
                        name: "Alphabet Inc.",
                        quantity: "450",
                        price: "$142.56",
                        value: "$64,152",
                        percentage: "3.0%",
                      },
                      { name: "Tesla Inc.", quantity: "800", price: "$175.34", value: "$140,272", percentage: "6.6%" },
                    ].map((holding, i) => (
                      <tr key={i} className="border-b">
                        <td className="py-3 text-sm">{holding.name}</td>
                        <td className="py-3 text-sm">{holding.quantity}</td>
                        <td className="py-3 text-sm">{holding.price}</td>
                        <td className="py-3 text-sm">{holding.value}</td>
                        <td className="py-3 text-sm">{holding.percentage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
