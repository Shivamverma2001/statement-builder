"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { useGlobalConfig } from "@/contexts/global-config-context"
import { useState } from "react"

export function HeaderFooterSetup() {
  const { config, updateConfig } = useGlobalConfig()
  const { headerFooter } = config

  // Create local state for header content and footer content
  const [headerContent, setHeaderContent] = useState(headerFooter.headerContent)
  const [footerContent, setFooterContent] = useState(headerFooter.footerContent)

  // Update header settings
  const updateHeaderSetting = (key: string, value: any) => {
    updateConfig("headerFooter", { [key]: value })
  }

  // Add header content item
  const addHeaderContentItem = () => {
    const newContent = [...headerContent, { type: "client-name", format: "{client.name}" }]
    setHeaderContent(newContent)
    updateConfig("headerFooter", { headerContent: newContent })
  }

  // Remove header content item
  const removeHeaderContentItem = (index: number) => {
    const newContent = headerContent.filter((_, i) => i !== index)
    setHeaderContent(newContent)
    updateConfig("headerFooter", { headerContent: newContent })
  }

  // Update header content item
  const updateHeaderContentItem = (index: number, field: string, value: string) => {
    const newContent = [...headerContent]
    newContent[index] = { ...newContent[index], [field]: value }
    setHeaderContent(newContent)
    updateConfig("headerFooter", { headerContent: newContent })
  }

  // Add footer content item
  const addFooterContentItem = () => {
    const newContent = [...footerContent, { type: "page-number", format: "Page {page} of {total}" }]
    setFooterContent(newContent)
    updateConfig("headerFooter", { footerContent: newContent })
  }

  // Remove footer content item
  const removeFooterContentItem = (index: number) => {
    const newContent = footerContent.filter((_, i) => i !== index)
    setFooterContent(newContent)
    updateConfig("headerFooter", { footerContent: newContent })
  }

  // Update footer content item
  const updateFooterContentItem = (index: number, field: string, value: string) => {
    const newContent = [...footerContent]
    newContent[index] = { ...newContent[index], [field]: value }
    setFooterContent(newContent)
    updateConfig("headerFooter", { footerContent: newContent })
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="header">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="header">Header</TabsTrigger>
          <TabsTrigger value="footer">Footer</TabsTrigger>
        </TabsList>
        <TabsContent value="header" className="space-y-6 pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Header Configuration</CardTitle>
              <CardDescription>Configure how the header appears on each page</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-header">Show Header</Label>
                  <Switch
                    id="show-header"
                    checked={headerFooter.showHeader}
                    onCheckedChange={(checked) => updateHeaderSetting("showHeader", checked)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Header Style</Label>
                <RadioGroup
                  value={headerFooter.headerStyle}
                  onValueChange={(value) => updateHeaderSetting("headerStyle", value)}
                  className="grid grid-cols-3 gap-4"
                >
                  <div>
                    <RadioGroupItem value="logo-left" id="logo-left" className="peer sr-only" />
                    <Label
                      htmlFor="logo-left"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="mb-2 flex h-8 w-full items-center rounded border-2 p-1">
                        <div className="h-6 w-6 rounded-sm bg-muted"></div>
                        <div className="ml-auto h-2 w-16 rounded-sm bg-muted"></div>
                      </div>
                      Logo Left
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="logo-center" id="logo-center" className="peer sr-only" />
                    <Label
                      htmlFor="logo-center"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="mb-2 flex h-8 w-full items-center justify-center rounded border-2 p-1">
                        <div className="h-6 w-6 rounded-sm bg-muted"></div>
                      </div>
                      Logo Center
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="logo-right" id="logo-right" className="peer sr-only" />
                    <Label
                      htmlFor="logo-right"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="mb-2 flex h-8 w-full items-center rounded border-2 p-1">
                        <div className="mr-auto h-2 w-16 rounded-sm bg-muted"></div>
                        <div className="h-6 w-6 rounded-sm bg-muted"></div>
                      </div>
                      Logo Right
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>Header Content</Label>
                <div className="space-y-2">
                  {headerContent.map((content, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Select
                        value={content.type}
                        onValueChange={(value) => updateHeaderContentItem(index, "type", value)}
                      >
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Select content" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="client-name">Client Name</SelectItem>
                          <SelectItem value="account-number">Account Number</SelectItem>
                          <SelectItem value="report-date">Report Date</SelectItem>
                          <SelectItem value="advisor-name">Advisor Name</SelectItem>
                          <SelectItem value="custom-text">Custom Text</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        placeholder="Format"
                        value={content.format}
                        onChange={(e) => updateHeaderContentItem(index, "format", e.target.value)}
                        className="flex-1"
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeHeaderContentItem(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="mt-2 gap-1" onClick={addHeaderContentItem}>
                    <Plus className="h-3 w-3" /> Add Content
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="header-border">Show Border</Label>
                  <Switch
                    id="header-border"
                    checked={headerFooter.headerBorder}
                    onCheckedChange={(checked) => updateHeaderSetting("headerBorder", checked)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Header Height</Label>
                <Select
                  value={headerFooter.headerHeight}
                  onValueChange={(value) => updateHeaderSetting("headerHeight", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select height" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small (15mm)</SelectItem>
                    <SelectItem value="medium">Medium (20mm)</SelectItem>
                    <SelectItem value="large">Large (25mm)</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="first-page-header">Show on First Page</Label>
                  <Switch
                    id="first-page-header"
                    checked={headerFooter.showOnFirstPage}
                    onCheckedChange={(checked) => updateHeaderSetting("showOnFirstPage", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="footer" className="space-y-6 pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Footer Configuration</CardTitle>
              <CardDescription>Configure how the footer appears on each page</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-footer">Show Footer</Label>
                  <Switch
                    id="show-footer"
                    checked={headerFooter.showFooter}
                    onCheckedChange={(checked) => updateConfig("headerFooter", { showFooter: checked })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Footer Style</Label>
                <RadioGroup
                  value={headerFooter.footerStyle}
                  onValueChange={(value) => updateConfig("headerFooter", { footerStyle: value })}
                  className="grid grid-cols-2 gap-4"
                >
                  <div>
                    <RadioGroupItem value="standard" id="standard" className="peer sr-only" />
                    <Label
                      htmlFor="standard"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="mb-2 flex h-8 w-full items-center justify-between rounded border-2 p-1">
                        <div className="h-2 w-16 rounded-sm bg-muted"></div>
                        <div className="h-4 w-4 rounded-sm bg-muted"></div>
                        <div className="h-2 w-16 rounded-sm bg-muted"></div>
                      </div>
                      Standard
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="disclaimer" id="disclaimer" className="peer sr-only" />
                    <Label
                      htmlFor="disclaimer"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="mb-2 flex h-8 w-full flex-col justify-center rounded border-2 p-1">
                        <div className="h-1 w-full rounded-sm bg-muted"></div>
                        <div className="mt-1 h-1 w-full rounded-sm bg-muted"></div>
                        <div className="mt-1 h-1 w-3/4 rounded-sm bg-muted"></div>
                      </div>
                      With Disclaimer
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>Footer Content</Label>
                <div className="space-y-2">
                  {footerContent.map((content, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Select
                        value={content.type}
                        onValueChange={(value) => updateFooterContentItem(index, "type", value)}
                      >
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Select content" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="page-number">Page Number</SelectItem>
                          <SelectItem value="total-pages">Total Pages</SelectItem>
                          <SelectItem value="report-date">Report Date</SelectItem>
                          <SelectItem value="company-name">Company Name</SelectItem>
                          <SelectItem value="disclaimer">Disclaimer</SelectItem>
                          <SelectItem value="custom-text">Custom Text</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        placeholder="Format"
                        value={content.format}
                        onChange={(e) => updateFooterContentItem(index, "format", e.target.value)}
                        className="flex-1"
                      />
                      <Button variant="ghost" size="icon" onClick={() => removeFooterContentItem(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="mt-2 gap-1" onClick={addFooterContentItem}>
                    <Plus className="h-3 w-3" /> Add Content
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="footer-border">Show Border</Label>
                  <Switch
                    id="footer-border"
                    checked={headerFooter.footerBorder}
                    onCheckedChange={(checked) => updateConfig("headerFooter", { footerBorder: checked })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Footer Height</Label>
                <Select
                  value={headerFooter.footerHeight}
                  onValueChange={(value) => updateConfig("headerFooter", { footerHeight: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select height" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small (15mm)</SelectItem>
                    <SelectItem value="medium">Medium (20mm)</SelectItem>
                    <SelectItem value="large">Large (25mm)</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="last-page-footer">Special Last Page Footer</Label>
                  <Switch
                    id="last-page-footer"
                    checked={headerFooter.specialLastPageFooter}
                    onCheckedChange={(checked) => updateConfig("headerFooter", { specialLastPageFooter: checked })}
                  />
                </div>
                <div className="rounded-md border p-4">
                  <p className="text-sm text-muted-foreground">
                    Enable to configure a different footer for the last page, such as extended disclaimers or contact
                    information.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
