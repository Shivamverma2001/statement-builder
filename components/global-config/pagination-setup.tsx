"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { useGlobalConfig } from "@/contexts/global-config-context"

export function PaginationSetup() {
  const { config, updateConfig } = useGlobalConfig()
  const { pagination } = config

  // Update pagination setting
  const updatePaginationSetting = (key: string, value: any) => {
    updateConfig("pagination", { [key]: value })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Pagination Format</CardTitle>
          <CardDescription>Configure how page numbers appear in your statement</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Page Number Format</Label>
            <RadioGroup
              value={pagination.format}
              onValueChange={(value) => updatePaginationSetting("format", value)}
              className="grid grid-cols-3 gap-4"
            >
              <div>
                <RadioGroupItem value="standard" id="standard-format" className="peer sr-only" />
                <Label
                  htmlFor="standard-format"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 flex h-8 w-full items-center justify-center rounded border text-sm">Page 1</div>
                  Standard
                </Label>
              </div>
              <div>
                <RadioGroupItem value="of-total" id="of-total-format" className="peer sr-only" />
                <Label
                  htmlFor="of-total-format"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 flex h-8 w-full items-center justify-center rounded border text-sm">
                    Page 1 of 10
                  </div>
                  With Total
                </Label>
              </div>
              <div>
                <RadioGroupItem value="numeric" id="numeric-format" className="peer sr-only" />
                <Label
                  htmlFor="numeric-format"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 flex h-8 w-full items-center justify-center rounded border text-sm">1</div>
                  Numeric Only
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label>Page Number Position</Label>
            <RadioGroup
              value={pagination.position}
              onValueChange={(value) => updatePaginationSetting("position", value)}
              className="grid grid-cols-3 gap-4"
            >
              <div>
                <RadioGroupItem value="footer-left" id="footer-left" className="peer sr-only" />
                <Label
                  htmlFor="footer-left"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 flex h-8 w-full flex-col justify-end rounded border">
                    <div className="flex items-center border-t p-1">
                      <div className="text-[0.5rem]">Page 1</div>
                    </div>
                  </div>
                  Footer Left
                </Label>
              </div>
              <div>
                <RadioGroupItem value="footer-center" id="footer-center" className="peer sr-only" />
                <Label
                  htmlFor="footer-center"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 flex h-8 w-full flex-col justify-end rounded border">
                    <div className="flex items-center justify-center border-t p-1">
                      <div className="text-[0.5rem]">Page 1</div>
                    </div>
                  </div>
                  Footer Center
                </Label>
              </div>
              <div>
                <RadioGroupItem value="footer-right" id="footer-right" className="peer sr-only" />
                <Label
                  htmlFor="footer-right"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 flex h-8 w-full flex-col justify-end rounded border">
                    <div className="flex items-center justify-end border-t p-1">
                      <div className="text-[0.5rem]">Page 1</div>
                    </div>
                  </div>
                  Footer Right
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label>Custom Page Number Format</Label>
            <Input
              placeholder="Page {page} of {total}"
              value={pagination.customFormat}
              onChange={(e) => updatePaginationSetting("customFormat", e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Use {"{page}"} for current page number and {"{total}"} for total pages.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="start-numbering">Start Numbering from First Page</Label>
              <Switch
                id="start-numbering"
                checked={pagination.startFromFirstPage}
                onCheckedChange={(checked) => updatePaginationSetting("startFromFirstPage", checked)}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              When disabled, page numbering will start after the title page and table of contents.
            </p>
          </div>

          <div className="space-y-3">
            <Label>Numbering Style</Label>
            <Select
              value={pagination.numberingStyle}
              onValueChange={(value) => updatePaginationSetting("numberingStyle", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="arabic">Arabic (1, 2, 3)</SelectItem>
                <SelectItem value="roman-lower">Roman Lowercase (i, ii, iii)</SelectItem>
                <SelectItem value="roman-upper">Roman Uppercase (I, II, III)</SelectItem>
                <SelectItem value="alpha-lower">Alphabetic Lowercase (a, b, c)</SelectItem>
                <SelectItem value="alpha-upper">Alphabetic Uppercase (A, B, C)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="section-numbering">Section-Based Page Numbering</Label>
              <Switch
                id="section-numbering"
                checked={pagination.sectionBasedNumbering}
                onCheckedChange={(checked) => updatePaginationSetting("sectionBasedNumbering", checked)}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              When enabled, page numbers will reset at the start of each major section (e.g., 1-1, 1-2, 2-1, 2-2).
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
