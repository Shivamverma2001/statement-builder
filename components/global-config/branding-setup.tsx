"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { ImageIcon, Upload, X } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useGlobalConfig } from "@/contexts/global-config-context"
import { toast } from "@/components/ui/use-toast"

export function BrandingSetup() {
  const { config, updateConfig } = useGlobalConfig()
  const { branding } = config

  const logoInputRef = useRef<HTMLInputElement>(null)
  const bgInputRef = useRef<HTMLInputElement>(null)

  const [logoUploading, setLogoUploading] = useState(false)
  const [bgUploading, setBgUploading] = useState(false)

  // Handle logo upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const validTypes = ["image/jpeg", "image/png", "image/svg+xml"]
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a JPG, PNG, or SVG file.",
        variant: "destructive",
      })
      return
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Logo image must be less than 2MB.",
        variant: "destructive",
      })
      return
    }

    setLogoUploading(true)

    const reader = new FileReader()
    reader.onload = (event) => {
      const base64 = event.target?.result as string
      updateConfig("branding", { logo: base64 })
      setLogoUploading(false)
      toast({
        title: "Logo uploaded",
        description: "Your logo has been uploaded successfully.",
      })
    }
    reader.onerror = () => {
      setLogoUploading(false)
      toast({
        title: "Upload failed",
        description: "There was an error uploading your logo.",
        variant: "destructive",
      })
    }
    reader.readAsDataURL(file)
  }

  // Handle background image upload
  const handleBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const validTypes = ["image/jpeg", "image/png"]
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a JPG or PNG file.",
        variant: "destructive",
      })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Background image must be less than 5MB.",
        variant: "destructive",
      })
      return
    }

    setBgUploading(true)

    const reader = new FileReader()
    reader.onload = (event) => {
      const base64 = event.target?.result as string
      updateConfig("branding", { titlePageBackground: base64 })
      setBgUploading(false)
      toast({
        title: "Background image uploaded",
        description: "Your title page background has been uploaded successfully.",
      })
    }
    reader.onerror = () => {
      setBgUploading(false)
      toast({
        title: "Upload failed",
        description: "There was an error uploading your background image.",
        variant: "destructive",
      })
    }
    reader.readAsDataURL(file)
  }

  // Remove logo
  const removeLogo = () => {
    updateConfig("branding", { logo: null })
    if (logoInputRef.current) {
      logoInputRef.current.value = ""
    }
    toast({
      title: "Logo removed",
      description: "Your logo has been removed.",
    })
  }

  // Remove background image
  const removeBgImage = () => {
    updateConfig("branding", { titlePageBackground: null })
    if (bgInputRef.current) {
      bgInputRef.current.value = ""
    }
    toast({
      title: "Background image removed",
      description: "Your title page background has been removed.",
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Logo & Images</CardTitle>
          <CardDescription>Configure your branding images</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Company Logo</Label>
            <div className="flex items-start gap-4">
              <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-md border-2 border-dashed">
                {branding.logo ? (
                  <>
                    <img
                      src={branding.logo || "/placeholder.svg"}
                      alt="Company Logo"
                      className="h-full w-full object-contain"
                    />
                    <button
                      onClick={removeLogo}
                      className="absolute right-1 top-1 rounded-full bg-background p-1 shadow-sm hover:bg-muted"
                      aria-label="Remove logo"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-1 text-center">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">No logo uploaded</span>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <input
                  ref={logoInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.svg"
                  onChange={handleLogoUpload}
                  className="hidden"
                  id="logo-upload"
                />
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => logoInputRef.current?.click()}
                  disabled={logoUploading}
                >
                  <Upload className="h-4 w-4" />
                  {logoUploading ? "Uploading..." : "Upload Logo"}
                </Button>
                <p className="text-xs text-muted-foreground">
                  Recommended size: 300x100 pixels. <br />
                  Supported formats: PNG, JPG, SVG
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Title Page Background</Label>
            <div className="flex items-start gap-4">
              <div className="relative flex h-40 w-32 items-center justify-center overflow-hidden rounded-md border-2 border-dashed">
                {branding.titlePageBackground ? (
                  <>
                    <img
                      src={branding.titlePageBackground || "/placeholder.svg"}
                      alt="Title Page Background"
                      className="h-full w-full object-cover"
                    />
                    <button
                      onClick={removeBgImage}
                      className="absolute right-1 top-1 rounded-full bg-background p-1 shadow-sm hover:bg-muted"
                      aria-label="Remove background image"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-1 text-center">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">No image uploaded</span>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <input
                  ref={bgInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleBgUpload}
                  className="hidden"
                  id="bg-upload"
                />
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => bgInputRef.current?.click()}
                  disabled={bgUploading}
                >
                  <Upload className="h-4 w-4" />
                  {bgUploading ? "Uploading..." : "Upload Image"}
                </Button>
                <p className="text-xs text-muted-foreground">
                  Recommended size: 1200x1600 pixels. <br />
                  Supported formats: PNG, JPG
                </p>
                <div className="flex items-center gap-2">
                  <Label htmlFor="background-opacity" className="text-xs">
                    Background Opacity:
                  </Label>
                  <Select
                    value={branding.backgroundOpacity}
                    onValueChange={(value) => updateConfig("branding", { backgroundOpacity: value })}
                  >
                    <SelectTrigger className="h-8 w-20">
                      <SelectValue placeholder="Opacity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10%</SelectItem>
                      <SelectItem value="25">25%</SelectItem>
                      <SelectItem value="50">50%</SelectItem>
                      <SelectItem value="75">75%</SelectItem>
                      <SelectItem value="100">100%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="watermark">Use Watermark</Label>
              <Switch
                id="watermark"
                checked={branding.useWatermark}
                onCheckedChange={(checked) => updateConfig("branding", { useWatermark: checked })}
              />
            </div>
            <div className="rounded-md border p-4">
              <p className="text-sm text-muted-foreground">
                Enable to add a watermark to all pages. You can use your logo or a custom image.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Typography</CardTitle>
          <CardDescription>Configure fonts and text styles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs defaultValue="fonts">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="fonts">Fonts</TabsTrigger>
              <TabsTrigger value="text-styles">Text Styles</TabsTrigger>
            </TabsList>
            <TabsContent value="fonts" className="pt-4 space-y-4">
              <div className="space-y-3">
                <Label>Heading Font</Label>
                <Select
                  value={branding.headingFont}
                  onValueChange={(value) => updateConfig("branding", { headingFont: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="arial">Arial</SelectItem>
                    <SelectItem value="helvetica">Helvetica</SelectItem>
                    <SelectItem value="times">Times New Roman</SelectItem>
                    <SelectItem value="calibri">Calibri</SelectItem>
                    <SelectItem value="georgia">Georgia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Body Font</Label>
                <Select
                  value={branding.bodyFont}
                  onValueChange={(value) => updateConfig("branding", { bodyFont: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="arial">Arial</SelectItem>
                    <SelectItem value="helvetica">Helvetica</SelectItem>
                    <SelectItem value="times">Times New Roman</SelectItem>
                    <SelectItem value="calibri">Calibri</SelectItem>
                    <SelectItem value="georgia">Georgia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Font Size Scale</Label>
                <RadioGroup
                  value={branding.fontSizeScale}
                  onValueChange={(value) =>
                    updateConfig("branding", { fontSizeScale: value as "small" | "medium" | "large" })
                  }
                  className="grid grid-cols-3 gap-4"
                >
                  <div>
                    <RadioGroupItem value="small" id="small-font" className="peer sr-only" />
                    <Label
                      htmlFor="small-font"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <span className="text-sm">Aa</span>
                      <span className="mt-1 text-xs">Small</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="medium" id="medium-font" className="peer sr-only" />
                    <Label
                      htmlFor="medium-font"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <span className="text-base">Aa</span>
                      <span className="mt-1 text-xs">Medium</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="large" id="large-font" className="peer sr-only" />
                    <Label
                      htmlFor="large-font"
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <span className="text-lg">Aa</span>
                      <span className="mt-1 text-xs">Large</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </TabsContent>
            <TabsContent value="text-styles" className="pt-4 space-y-4">
              <div className="space-y-3">
                <Label>Heading 1</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    value={branding.headingSizes.h1.size}
                    onValueChange={(value) =>
                      updateConfig("branding", {
                        headingSizes: {
                          ...branding.headingSizes,
                          h1: { ...branding.headingSizes.h1, size: value },
                        },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="18">18pt</SelectItem>
                      <SelectItem value="20">20pt</SelectItem>
                      <SelectItem value="22">22pt</SelectItem>
                      <SelectItem value="24">24pt</SelectItem>
                      <SelectItem value="28">28pt</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select
                    value={branding.headingSizes.h1.weight}
                    onValueChange={(value) =>
                      updateConfig("branding", {
                        headingSizes: {
                          ...branding.headingSizes,
                          h1: { ...branding.headingSizes.h1, weight: value },
                        },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Weight" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="semibold">Semibold</SelectItem>
                      <SelectItem value="bold">Bold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Heading 2</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    value={branding.headingSizes.h2.size}
                    onValueChange={(value) =>
                      updateConfig("branding", {
                        headingSizes: {
                          ...branding.headingSizes,
                          h2: { ...branding.headingSizes.h2, size: value },
                        },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="16">16pt</SelectItem>
                      <SelectItem value="18">18pt</SelectItem>
                      <SelectItem value="20">20pt</SelectItem>
                      <SelectItem value="22">22pt</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select
                    value={branding.headingSizes.h2.weight}
                    onValueChange={(value) =>
                      updateConfig("branding", {
                        headingSizes: {
                          ...branding.headingSizes,
                          h2: { ...branding.headingSizes.h2, weight: value },
                        },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Weight" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="semibold">Semibold</SelectItem>
                      <SelectItem value="bold">Bold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Body Text</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    value={branding.bodyTextSize.size}
                    onValueChange={(value) =>
                      updateConfig("branding", {
                        bodyTextSize: { ...branding.bodyTextSize, size: value },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9">9pt</SelectItem>
                      <SelectItem value="10">10pt</SelectItem>
                      <SelectItem value="11">11pt</SelectItem>
                      <SelectItem value="12">12pt</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select
                    value={branding.bodyTextSize.weight}
                    onValueChange={(value) =>
                      updateConfig("branding", {
                        bodyTextSize: { ...branding.bodyTextSize, weight: value },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Weight" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Caption/Small Text</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    value={branding.captionTextSize.size}
                    onValueChange={(value) =>
                      updateConfig("branding", {
                        captionTextSize: { ...branding.captionTextSize, size: value },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="8">8pt</SelectItem>
                      <SelectItem value="9">9pt</SelectItem>
                      <SelectItem value="10">10pt</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select
                    value={branding.captionTextSize.weight}
                    onValueChange={(value) =>
                      updateConfig("branding", {
                        captionTextSize: { ...branding.captionTextSize, weight: value },
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Weight" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
