"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MainNav } from "@/components/main-nav"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"

export default function GenerationPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [isGenerating, setIsGenerating] = useState(false)
  const [isGenerated, setIsGenerated] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false)
      setIsGenerated(true)
    }, 2000)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container flex h-16 items-center px-4 sm:px-6 lg:px-8">
          <MainNav />
        </div>
      </header>
      <main className="flex-1">
        <div className="container py-6">
          <h1 className="text-2xl font-bold">Generate Statements</h1>
          <Tabs defaultValue="individual" className="mt-6">
            <TabsList>
              <TabsTrigger value="individual">Individual</TabsTrigger>
              <TabsTrigger value="bulk">Bulk Generation</TabsTrigger>
              <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            </TabsList>
            <TabsContent value="individual" className="mt-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Statement Configuration</CardTitle>
                    <CardDescription>Configure the statement parameters for generation.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="template">Template</Label>
                      <Select defaultValue="quarterly">
                        <SelectTrigger id="template">
                          <SelectValue placeholder="Select template" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="quarterly">Quarterly Performance Report</SelectItem>
                          <SelectItem value="monthly">Monthly Portfolio Summary</SelectItem>
                          <SelectItem value="annual">Annual Investment Review</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="client">Client</Label>
                      <Select defaultValue="john-doe">
                        <SelectTrigger id="client">
                          <SelectValue placeholder="Select client" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="john-doe">John Doe</SelectItem>
                          <SelectItem value="jane-smith">Jane Smith</SelectItem>
                          <SelectItem value="robert-johnson">Robert Johnson</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Statement Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !date && "text-muted-foreground",
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label>Delivery Options</Label>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="email" />
                          <label
                            htmlFor="email"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Email to client
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="portal" defaultChecked />
                          <label
                            htmlFor="portal"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Upload to client portal
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="download" defaultChecked />
                          <label
                            htmlFor="download"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Download PDF
                          </label>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button onClick={handleGenerate} disabled={isGenerating}>
                      {isGenerating ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        "Generate Statement"
                      )}
                    </Button>
                  </CardFooter>
                </Card>
                <div>
                  {isGenerated ? (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Check className="mr-2 h-5 w-5 text-green-500" />
                          Statement Generated
                        </CardTitle>
                        <CardDescription>Your statement has been successfully generated.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="rounded-md border p-4">
                          <div className="mb-4 flex justify-center">
                            <img
                              alt="Statement preview"
                              className="rounded border"
                              height={300}
                              src="/placeholder.svg?height=300&width=220&query=financial+statement+document"
                              width={220}
                            />
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Template:</span>
                              <span>Quarterly Performance Report</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Client:</span>
                              <span>John Doe</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Date:</span>
                              <span>{date ? format(date, "PPP") : "N/A"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Status:</span>
                              <span className="text-green-500">Complete</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <Button variant="outline">View Details</Button>
                        <Button>Download PDF</Button>
                      </CardFooter>
                    </Card>
                  ) : (
                    <div className="flex h-full items-center justify-center rounded-lg border border-dashed p-8">
                      <div className="text-center">
                        <h3 className="text-lg font-medium">Preview Area</h3>
                        <p className="mt-2 text-sm text-muted-foreground">Generated statement will appear here.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="bulk" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Bulk Generation</CardTitle>
                  <CardDescription>Generate statements for multiple clients at once.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="template-bulk">Template</Label>
                    <Select defaultValue="quarterly">
                      <SelectTrigger id="template-bulk">
                        <SelectValue placeholder="Select template" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="quarterly">Quarterly Performance Report</SelectItem>
                        <SelectItem value="monthly">Monthly Portfolio Summary</SelectItem>
                        <SelectItem value="annual">Annual Investment Review</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Client Selection</Label>
                    <div className="rounded-md border p-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="client-1" defaultChecked />
                          <label
                            htmlFor="client-1"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            John Doe
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="client-2" defaultChecked />
                          <label
                            htmlFor="client-2"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Jane Smith
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="client-3" />
                          <label
                            htmlFor="client-3"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Robert Johnson
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="client-4" />
                          <label
                            htmlFor="client-4"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Emily Williams
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="client-5" />
                          <label
                            htmlFor="client-5"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Michael Brown
                          </label>
                        </div>
                      </div>
                      <div className="mt-2 flex justify-between">
                        <Button variant="link" size="sm" className="h-auto p-0">
                          Select All
                        </Button>
                        <Button variant="link" size="sm" className="h-auto p-0">
                          Clear Selection
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Statement Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label>Delivery Options</Label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="email-bulk" />
                        <label
                          htmlFor="email-bulk"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Email to clients
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="portal-bulk" defaultChecked />
                        <label
                          htmlFor="portal-bulk"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Upload to client portal
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="download-bulk" defaultChecked />
                        <label
                          htmlFor="download-bulk"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Download as ZIP
                        </label>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Generate Statements (2)</Button>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="scheduled" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Scheduled Generation</CardTitle>
                  <CardDescription>Set up automatic statement generation on a schedule.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="schedule-name">Schedule Name</Label>
                    <Input id="schedule-name" placeholder="e.g., Monthly Client Statements" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template-scheduled">Template</Label>
                    <Select defaultValue="monthly">
                      <SelectTrigger id="template-scheduled">
                        <SelectValue placeholder="Select template" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="quarterly">Quarterly Performance Report</SelectItem>
                        <SelectItem value="monthly">Monthly Portfolio Summary</SelectItem>
                        <SelectItem value="annual">Annual Investment Review</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Frequency</Label>
                    <Select defaultValue="monthly">
                      <SelectTrigger id="frequency">
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client-group">Client Group</Label>
                    <Select defaultValue="all">
                      <SelectTrigger id="client-group">
                        <SelectValue placeholder="Select client group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Clients</SelectItem>
                        <SelectItem value="high-net-worth">High Net Worth</SelectItem>
                        <SelectItem value="retirement">Retirement Accounts</SelectItem>
                        <SelectItem value="custom">Custom Selection</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Delivery Options</Label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="email-scheduled" defaultChecked />
                        <label
                          htmlFor="email-scheduled"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Email to clients
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="portal-scheduled" defaultChecked />
                        <label
                          htmlFor="portal-scheduled"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Upload to client portal
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="notification" defaultChecked />
                        <label
                          htmlFor="notification"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Notify me when complete
                        </label>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Create Schedule</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
