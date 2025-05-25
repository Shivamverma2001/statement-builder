"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useGlobalConfig } from "@/contexts/global-config-context"

export function LayoutSetup() {
  const { config, updateConfig } = useGlobalConfig()
  const { layout } = config

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Page Setup</CardTitle>
          <CardDescription>Configure basic page layout settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <Label>Page Size</Label>
              <Select
                value={layout.pageSize}
                onValueChange={(value) => updateConfig("layout", { pageSize: value as "a4" | "letter" | "legal" })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select page size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a4">A4 (210 × 297 mm)</SelectItem>
                  <SelectItem value="letter">Letter (8.5 × 11 in)</SelectItem>
                  <SelectItem value="legal">Legal (8.5 × 14 in)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Orientation</Label>
              <Select
                value={layout.orientation}
                onValueChange={(value) => updateConfig("layout", { orientation: value as "portrait" | "landscape" })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select orientation" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="portrait">Portrait</SelectItem>
                  <SelectItem value="landscape">Landscape</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Margins: {layout.margins}mm</Label>
            <Slider
              value={[layout.margins]}
              onValueChange={(value) => updateConfig("layout", { margins: value[0] })}
              max={50}
              min={10}
              step={5}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <Label>Column Layout</Label>
            <RadioGroup
              value={layout.columnLayout}
              onValueChange={(value) => updateConfig("layout", { columnLayout: value as "single" | "two" | "mixed" })}
              className="grid grid-cols-3 gap-4"
            >
              <div>
                <RadioGroupItem value="single" id="single-column" className="peer sr-only" />
                <Label
                  htmlFor="single-column"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="h-8 w-6 rounded bg-muted"></div>
                  <span className="mt-2 text-xs">Single</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="two" id="two-column" className="peer sr-only" />
                <Label
                  htmlFor="two-column"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="flex h-8 gap-1">
                    <div className="h-8 w-3 rounded bg-muted"></div>
                    <div className="h-8 w-3 rounded bg-muted"></div>
                  </div>
                  <span className="mt-2 text-xs">Two</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="mixed" id="mixed-column" className="peer sr-only" />
                <Label
                  htmlFor="mixed-column"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="flex h-8 gap-1">
                    <div className="h-8 w-4 rounded bg-muted"></div>
                    <div className="h-8 w-2 rounded bg-muted"></div>
                  </div>
                  <span className="mt-2 text-xs">Mixed</span>
                </Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Section Layout</CardTitle>
          <CardDescription>Configure how sections are organized and separated</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Section Spacing</Label>
            <Select
              value={layout.sectionSpacing}
              onValueChange={(value) =>
                updateConfig("layout", { sectionSpacing: value as "compact" | "medium" | "relaxed" })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select spacing" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="compact">Compact</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="relaxed">Relaxed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Section Dividers</Label>
            <Select
              value={layout.sectionDividers}
              onValueChange={(value) => updateConfig("layout", { sectionDividers: value as "none" | "line" | "space" })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select divider style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="line">Line</SelectItem>
                <SelectItem value="space">Space</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {layout.sectionDividers === "line" && (
            <div className="space-y-3">
              <Label>Divider Style</Label>
              <Select
                value={layout.dividerStyle}
                onValueChange={(value) =>
                  updateConfig("layout", { dividerStyle: value as "solid" | "dashed" | "dotted" })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select line style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="solid">Solid</SelectItem>
                  <SelectItem value="dashed">Dashed</SelectItem>
                  <SelectItem value="dotted">Dotted</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Document Structure</CardTitle>
          <CardDescription>Configure document organization and navigation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="title-page">Include Title Page</Label>
            <Switch
              id="title-page"
              checked={layout.includeTitlePage}
              onCheckedChange={(checked) => updateConfig("layout", { includeTitlePage: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="table-of-contents">Include Table of Contents</Label>
            <Switch
              id="table-of-contents"
              checked={layout.includeTableOfContents}
              onCheckedChange={(checked) => updateConfig("layout", { includeTableOfContents: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="section-numbering">Section Numbering</Label>
            <Switch
              id="section-numbering"
              checked={layout.sectionNumbering}
              onCheckedChange={(checked) => updateConfig("layout", { sectionNumbering: checked })}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
