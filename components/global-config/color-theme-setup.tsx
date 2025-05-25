"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useGlobalConfig } from "@/contexts/global-config-context"

export function ColorThemeSetup() {
  const { config, updateConfig } = useGlobalConfig()
  const { colorTheme } = config

  // Update color theme setting
  const updateColorThemeSetting = (key: string, value: any) => {
    updateConfig("colorTheme", { [key]: value })
  }

  // Handle theme selection
  const handleThemeSelection = (theme: string) => {
    let themeColors = {}

    switch (theme) {
      case "blue":
        themeColors = {
          primaryColor: "#2563EB",
          secondaryColor: "#334155",
          accentColor: "#38BDF8",
        }
        break
      case "green":
        themeColors = {
          primaryColor: "#16A34A",
          secondaryColor: "#334155",
          accentColor: "#4ADE80",
        }
        break
      case "purple":
        themeColors = {
          primaryColor: "#9333EA",
          secondaryColor: "#334155",
          accentColor: "#C084FC",
        }
        break
      // Custom theme keeps existing colors
    }

    updateConfig("colorTheme", {
      theme,
      ...themeColors,
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Color Theme</CardTitle>
          <CardDescription>Configure the color scheme for your statement</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Theme Selection</Label>
            <RadioGroup
              value={colorTheme.theme}
              onValueChange={handleThemeSelection}
              className="grid grid-cols-4 gap-4"
            >
              <div>
                <RadioGroupItem value="blue" id="blue-theme" className="peer sr-only" />
                <Label
                  htmlFor="blue-theme"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 grid h-12 w-full grid-cols-3 gap-1 overflow-hidden rounded">
                    <div className="bg-blue-900"></div>
                    <div className="bg-blue-600"></div>
                    <div className="bg-blue-300"></div>
                  </div>
                  Blue
                </Label>
              </div>
              <div>
                <RadioGroupItem value="green" id="green-theme" className="peer sr-only" />
                <Label
                  htmlFor="green-theme"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 grid h-12 w-full grid-cols-3 gap-1 overflow-hidden rounded">
                    <div className="bg-green-900"></div>
                    <div className="bg-green-600"></div>
                    <div className="bg-green-300"></div>
                  </div>
                  Green
                </Label>
              </div>
              <div>
                <RadioGroupItem value="purple" id="purple-theme" className="peer sr-only" />
                <Label
                  htmlFor="purple-theme"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 grid h-12 w-full grid-cols-3 gap-1 overflow-hidden rounded">
                    <div className="bg-purple-900"></div>
                    <div className="bg-purple-600"></div>
                    <div className="bg-purple-300"></div>
                  </div>
                  Purple
                </Label>
              </div>
              <div>
                <RadioGroupItem value="custom" id="custom-theme" className="peer sr-only" />
                <Label
                  htmlFor="custom-theme"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 grid h-12 w-full grid-cols-3 gap-1 overflow-hidden rounded">
                    <div className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500"></div>
                  </div>
                  Custom
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Tabs defaultValue="primary">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="primary">Primary Colors</TabsTrigger>
              <TabsTrigger value="charts">Chart Colors</TabsTrigger>
              <TabsTrigger value="text">Text Colors</TabsTrigger>
            </TabsList>
            <TabsContent value="primary" className="pt-4 space-y-4">
              <div className="space-y-3">
                <Label>Primary Color</Label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md" style={{ backgroundColor: colorTheme.primaryColor }}></div>
                  <Input
                    type="text"
                    value={colorTheme.primaryColor}
                    onChange={(e) => updateColorThemeSetting("primaryColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.primaryColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("primaryColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Secondary Color</Label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md" style={{ backgroundColor: colorTheme.secondaryColor }}></div>
                  <Input
                    type="text"
                    value={colorTheme.secondaryColor}
                    onChange={(e) => updateColorThemeSetting("secondaryColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.secondaryColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("secondaryColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Accent Color</Label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md" style={{ backgroundColor: colorTheme.accentColor }}></div>
                  <Input
                    type="text"
                    value={colorTheme.accentColor}
                    onChange={(e) => updateColorThemeSetting("accentColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.accentColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("accentColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Background Color</Label>
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-md border"
                    style={{ backgroundColor: colorTheme.backgroundColor }}
                  ></div>
                  <Input
                    type="text"
                    value={colorTheme.backgroundColor}
                    onChange={(e) => updateColorThemeSetting("backgroundColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.backgroundColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("backgroundColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="charts" className="pt-4 space-y-4">
              <div className="space-y-3">
                <Label>Chart Color Palette</Label>
                <RadioGroup
                  value={colorTheme.chartPalette}
                  onValueChange={(value) => updateColorThemeSetting("chartPalette", value)}
                  className="grid grid-cols-3 gap-4"
                >
                  <div>
                    <RadioGroupItem value="default" id="default-palette" className="peer sr-only" />
                    <Label
                      htmlFor="default-palette"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="mb-2 flex h-8 w-full gap-1">
                        <div className="h-full w-1/5 rounded-sm bg-blue-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-green-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-yellow-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-purple-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-red-500"></div>
                      </div>
                      Default
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="monochrome" id="monochrome-palette" className="peer sr-only" />
                    <Label
                      htmlFor="monochrome-palette"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="mb-2 flex h-8 w-full gap-1">
                        <div className="h-full w-1/5 rounded-sm bg-blue-900"></div>
                        <div className="h-full w-1/5 rounded-sm bg-blue-700"></div>
                        <div className="h-full w-1/5 rounded-sm bg-blue-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-blue-300"></div>
                        <div className="h-full w-1/5 rounded-sm bg-blue-100"></div>
                      </div>
                      Monochrome
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="custom" id="custom-palette" className="peer sr-only" />
                    <Label
                      htmlFor="custom-palette"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="mb-2 flex h-8 w-full gap-1">
                        <div className="h-full w-1/5 rounded-sm bg-pink-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-orange-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-teal-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-indigo-500"></div>
                        <div className="h-full w-1/5 rounded-sm bg-rose-500"></div>
                      </div>
                      Custom
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="consistent-colors">Use Consistent Colors</Label>
                  <Switch
                    id="consistent-colors"
                    checked={colorTheme.useConsistentColors}
                    onCheckedChange={(checked) => updateColorThemeSetting("useConsistentColors", checked)}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  When enabled, the same data categories will always use the same colors across different charts.
                </p>
              </div>

              <div className="space-y-3">
                <Label>Chart Style</Label>
                <Select
                  value={colorTheme.chartStyle}
                  onValueChange={(value) => updateColorThemeSetting("chartStyle", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="flat">Flat</SelectItem>
                    <SelectItem value="gradient">Gradient</SelectItem>
                    <SelectItem value="pastel">Pastel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>
            <TabsContent value="text" className="pt-4 space-y-4">
              <div className="space-y-3">
                <Label>Heading Text Color</Label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md" style={{ backgroundColor: colorTheme.headingTextColor }}></div>
                  <Input
                    type="text"
                    value={colorTheme.headingTextColor}
                    onChange={(e) => updateColorThemeSetting("headingTextColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.headingTextColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("headingTextColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Body Text Color</Label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md" style={{ backgroundColor: colorTheme.bodyTextColor }}></div>
                  <Input
                    type="text"
                    value={colorTheme.bodyTextColor}
                    onChange={(e) => updateColorThemeSetting("bodyTextColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.bodyTextColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("bodyTextColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Muted Text Color</Label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md" style={{ backgroundColor: colorTheme.mutedTextColor }}></div>
                  <Input
                    type="text"
                    value={colorTheme.mutedTextColor}
                    onChange={(e) => updateColorThemeSetting("mutedTextColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.mutedTextColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("mutedTextColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Link Color</Label>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-md" style={{ backgroundColor: colorTheme.linkColor }}></div>
                  <Input
                    type="text"
                    value={colorTheme.linkColor}
                    onChange={(e) => updateColorThemeSetting("linkColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.linkColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("linkColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Positive Value Color</Label>
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-md"
                    style={{ backgroundColor: colorTheme.positiveValueColor }}
                  ></div>
                  <Input
                    type="text"
                    value={colorTheme.positiveValueColor}
                    onChange={(e) => updateColorThemeSetting("positiveValueColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.positiveValueColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("positiveValueColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Negative Value Color</Label>
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-md"
                    style={{ backgroundColor: colorTheme.negativeValueColor }}
                  ></div>
                  <Input
                    type="text"
                    value={colorTheme.negativeValueColor}
                    onChange={(e) => updateColorThemeSetting("negativeValueColor", e.target.value)}
                    className="w-32"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input")
                      input.type = "color"
                      input.value = colorTheme.negativeValueColor
                      input.addEventListener("change", (e) => {
                        updateColorThemeSetting("negativeValueColor", (e.target as HTMLInputElement).value)
                      })
                      input.click()
                    }}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Table Styling</CardTitle>
          <CardDescription>Configure the appearance of tables in your statement</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Table Style</Label>
            <RadioGroup
              value={colorTheme.tableStyle}
              onValueChange={(value) => updateColorThemeSetting("tableStyle", value)}
              className="grid grid-cols-3 gap-4"
            >
              <div>
                <RadioGroupItem value="bordered" id="bordered-table" className="peer sr-only" />
                <Label
                  htmlFor="bordered-table"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 w-full overflow-hidden rounded border">
                    <div className="grid grid-cols-3 border-b bg-muted p-1 text-[0.5rem]">
                      <div>Header</div>
                      <div>Header</div>
                      <div>Header</div>
                    </div>
                    <div className="grid grid-cols-3 border-b p-1 text-[0.5rem]">
                      <div>Cell</div>
                      <div>Cell</div>
                      <div>Cell</div>
                    </div>
                    <div className="grid grid-cols-3 border-b p-1 text-[0.5rem]">
                      <div>Cell</div>
                      <div>Cell</div>
                      <div>Cell</div>
                    </div>
                  </div>
                  Bordered
                </Label>
              </div>
              <div>
                <RadioGroupItem value="striped" id="striped-table" className="peer sr-only" />
                <Label
                  htmlFor="striped-table"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 w-full overflow-hidden rounded border">
                    <div className="grid grid-cols-3 bg-muted p-1 text-[0.5rem]">
                      <div>Header</div>
                      <div>Header</div>
                      <div>Header</div>
                    </div>
                    <div className="grid grid-cols-3 p-1 text-[0.5rem]">
                      <div>Cell</div>
                      <div>Cell</div>
                      <div>Cell</div>
                    </div>
                    <div className="grid grid-cols-3 bg-muted/50 p-1 text-[0.5rem]">
                      <div>Cell</div>
                      <div>Cell</div>
                      <div>Cell</div>
                    </div>
                  </div>
                  Striped
                </Label>
              </div>
              <div>
                <RadioGroupItem value="minimal" id="minimal-table" className="peer sr-only" />
                <Label
                  htmlFor="minimal-table"
                  className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mb-2 w-full overflow-hidden rounded">
                    <div className="grid grid-cols-3 border-b p-1 text-[0.5rem] font-medium">
                      <div>Header</div>
                      <div>Header</div>
                      <div>Header</div>
                    </div>
                    <div className="grid grid-cols-3 p-1 text-[0.5rem]">
                      <div>Cell</div>
                      <div>Cell</div>
                      <div>Cell</div>
                    </div>
                    <div className="grid grid-cols-3 p-1 text-[0.5rem]">
                      <div>Cell</div>
                      <div>Cell</div>
                      <div>Cell</div>
                    </div>
                  </div>
                  Minimal
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="table-header-bg">Colored Header Background</Label>
              <Switch
                id="table-header-bg"
                checked={colorTheme.tableHeaderBg}
                onCheckedChange={(checked) => updateColorThemeSetting("tableHeaderBg", checked)}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              When enabled, table headers will have a colored background using the accent color.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="table-borders">Show Table Borders</Label>
              <Switch
                id="table-borders"
                checked={colorTheme.tableBorders}
                onCheckedChange={(checked) => updateColorThemeSetting("tableBorders", checked)}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              When enabled, tables will display borders around cells and the table perimeter.
            </p>
          </div>

          <div className="space-y-3">
            <Label>Table Header Text Alignment</Label>
            <Select
              value={colorTheme.tableHeaderAlignment}
              onValueChange={(value) => updateColorThemeSetting("tableHeaderAlignment", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select alignment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="right">Right</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">Controls how text in table headers is aligned.</p>
          </div>

          <div className="space-y-3">
            <Label>Numeric Value Alignment</Label>
            <Select
              value={colorTheme.numericValueAlignment}
              onValueChange={(value) => updateColorThemeSetting("numericValueAlignment", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select alignment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="right">Right</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              Controls how numeric values (like prices and amounts) are aligned in table cells.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
