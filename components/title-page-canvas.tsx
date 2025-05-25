"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, X, Move, Type } from "lucide-react"
import { useGlobalConfig } from "@/contexts/global-config-context"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface TitlePageCanvasProps {
  sectionId: string
}

interface DragState {
  isDragging: boolean
  elementId: string | null
  startX: number
  startY: number
  startElementX: number
  startElementY: number
}

export function TitlePageCanvas({ sectionId }: TitlePageCanvasProps) {
  const { config, updateTitlePageSettings, addTitlePageElement, updateTitlePageElement, removeTitlePageElement } =
    useGlobalConfig()
  const { branding, colorTheme, layout } = config
  const canvasRef = useRef<HTMLDivElement>(null)
  const [activeElement, setActiveElement] = useState<string | null>(null)
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    elementId: null,
    startX: 0,
    startY: 0,
    startElementX: 0,
    startElementY: 0,
  })
  const [isAddTextDialogOpen, setIsAddTextDialogOpen] = useState(false)
  const [newTextContent, setNewTextContent] = useState("")
  const [newTextType, setNewTextType] = useState<"text" | "subtitle" | "date" | "custom">("text")

  // Find the current section
  const section = config.sections.find((s) => s.id === sectionId)
  const titleSettings = section?.titlePageSettings

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, elementId: string) => {
      e.preventDefault()
      e.stopPropagation()

      const canvasElement = canvasRef.current
      if (!canvasElement) return

      const canvasRect = canvasElement.getBoundingClientRect()

      // Get current element position
      let currentX = 0,
        currentY = 0
      if (elementId === "report-title") {
        currentX = titleSettings?.reportTitlePosition.x || 0
        currentY = titleSettings?.reportTitlePosition.y || 0
      } else {
        const element = titleSettings?.customElements.find((el) => el.id === elementId)
        if (element) {
          currentX = element.position.x
          currentY = element.position.y
        }
      }

      setDragState({
        isDragging: true,
        elementId,
        startX: e.clientX,
        startY: e.clientY,
        startElementX: currentX,
        startElementY: currentY,
      })

      setActiveElement(elementId)
    },
    [titleSettings],
  )

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragState.isDragging || !dragState.elementId) return

      const deltaX = e.clientX - dragState.startX
      const deltaY = e.clientY - dragState.startY

      const newX = Math.max(0, dragState.startElementX + deltaX)
      const newY = Math.max(0, dragState.startElementY + deltaY)

      if (dragState.elementId === "report-title") {
        updateTitlePageSettings(sectionId, {
          reportTitlePosition: {
            ...(titleSettings?.reportTitlePosition || { x: 0, y: 0, width: 0, height: 0 }),
            x: newX,
            y: newY,
          },
        })
      } else {
        const element = titleSettings?.customElements.find((el) => el.id === dragState.elementId)
        if (element) {
          updateTitlePageElement(sectionId, dragState.elementId, {
            position: {
              ...element.position,
              x: newX,
              y: newY,
            },
          })
        }
      }
    },
    [dragState, sectionId, titleSettings, updateTitlePageSettings, updateTitlePageElement],
  )

  const handleMouseUp = useCallback(() => {
    setDragState({
      isDragging: false,
      elementId: null,
      startX: 0,
      startY: 0,
      startElementX: 0,
      startElementY: 0,
    })
  }, [])

  // Add global event listeners
  useEffect(() => {
    if (dragState.isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)

      return () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [dragState.isDragging, handleMouseMove, handleMouseUp])

  const handleAddTextElement = () => {
    if (newTextContent.trim()) {
      addTitlePageElement(sectionId, {
        type: newTextType,
        content: newTextContent.trim(),
        position: {
          x: 50,
          y: 350,
          width: 300,
          height: 40,
        },
        style: {
          fontSize: "16",
          fontWeight: "normal",
          color: colorTheme.bodyTextColor,
          textAlign: "center",
        },
      })
      setNewTextContent("")
      setIsAddTextDialogOpen(false)
    }
  }

  const handleRemoveElement = (elementId: string) => {
    removeTitlePageElement(sectionId, elementId)
    if (activeElement === elementId) {
      setActiveElement(null)
    }
  }

  // Get background image style
  const getBackgroundImageStyle = () => {
    if (!branding.titlePageBackground) return {}

    const opacity = (titleSettings?.backgroundImageOpacity || 0) / 100

    let backgroundPosition = "center"
    let backgroundSize = titleSettings?.backgroundImageSize || "cover"

    switch (titleSettings?.backgroundImagePosition) {
      case "full":
        backgroundPosition = "center"
        break
      case "left":
        backgroundPosition = "left center"
        backgroundSize = "50% 100%"
        break
      case "right":
        backgroundPosition = "right center"
        backgroundSize = "50% 100%"
        break
      case "top":
        backgroundPosition = "center top"
        backgroundSize = "100% 50%"
        break
      case "bottom":
        backgroundPosition = "center bottom"
        backgroundSize = "100% 50%"
        break
      case "center":
        backgroundPosition = "center"
        backgroundSize = "50% 50%"
        break
    }

    return {
      backgroundImage: `url(${branding.titlePageBackground})`,
      backgroundPosition,
      backgroundSize,
      backgroundRepeat: "no-repeat",
      opacity,
    }
  }

  // Apply page size and orientation styles
  const getPageStyle = () => {
    let width, height

    // Set dimensions based on page size
    switch (layout.pageSize) {
      case "a4":
        width = 210
        height = 297
        break
      case "letter":
        width = 216
        height = 279
        break
      case "legal":
        width = 216
        height = 356
        break
      default:
        width = 210
        height = 297
    }

    // Swap dimensions if landscape
    if (layout.orientation === "landscape") {
      ;[width, height] = [height, width]
    }

    // Scale down for preview
    const scale = 0.8

    return {
      width: `${width * scale}mm`,
      height: `${height * scale}mm`,
      padding: `${layout.margins}px`,
      backgroundColor: colorTheme.backgroundColor,
      margin: "0 auto",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      position: "relative" as const,
      minHeight: "600px",
      overflow: "hidden",
    }
  }

  return (
    <div className="flex h-full">
      {/* Canvas */}
      <div className="flex-1 overflow-auto p-6">
        <Card className="h-full overflow-auto p-6">
          <div
            ref={canvasRef}
            style={getPageStyle()}
            className="rounded-lg border"
            onMouseDown={(e) => {
              // Only deselect if clicking on the canvas background
              if (e.target === e.currentTarget) {
                setActiveElement(null)
              }
            }}
          >
            {/* Background Image */}
            <div className="absolute inset-0 rounded-lg pointer-events-none" style={getBackgroundImageStyle()} />

            {/* Report Title */}
            <div
              style={{
                position: "absolute",
                left: `${titleSettings?.reportTitlePosition.x || 0}px`,
                top: `${titleSettings?.reportTitlePosition.y || 0}px`,
                width: `${titleSettings?.reportTitlePosition.width || 0}px`,
                height: `${titleSettings?.reportTitlePosition.height || 0}px`,
                border:
                  activeElement === "report-title" ? `2px solid ${colorTheme.primaryColor}` : "2px solid transparent",
                cursor: dragState.isDragging && dragState.elementId === "report-title" ? "grabbing" : "grab",
                zIndex: activeElement === "report-title" ? 10 : 1,
                userSelect: "none",
              }}
              onMouseDown={(e) => handleMouseDown(e, "report-title")}
            >
              <div
                className="flex h-full w-full items-center justify-center pointer-events-none"
                style={{
                  fontSize: `${titleSettings?.reportTitleStyle.fontSize || 24}px`,
                  fontWeight: titleSettings?.reportTitleStyle.fontWeight,
                  color: titleSettings?.reportTitleStyle.color,
                  textAlign: titleSettings?.reportTitleStyle.textAlign,
                  fontFamily: branding.headingFont,
                }}
              >
                Quarterly Performance Report
              </div>

              {activeElement === "report-title" && !dragState.isDragging && (
                <div className="absolute right-0 top-0 flex -translate-y-1/2 translate-x-1/2 space-x-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-6 w-6 rounded-full bg-background shadow-sm"
                    onMouseDown={(e) => {
                      e.stopPropagation()
                      handleMouseDown(e, "report-title")
                    }}
                  >
                    <Move className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>

            {/* Custom Elements */}
            {titleSettings?.customElements.map((element) => (
              <div
                key={element.id}
                style={{
                  position: "absolute",
                  left: `${element.position.x}px`,
                  top: `${element.position.y}px`,
                  width: `${element.position.width}px`,
                  height: `${element.position.height}px`,
                  border:
                    activeElement === element.id ? `2px solid ${colorTheme.primaryColor}` : "2px solid transparent",
                  cursor: dragState.isDragging && dragState.elementId === element.id ? "grabbing" : "grab",
                  zIndex: activeElement === element.id ? 10 : 1,
                  userSelect: "none",
                }}
                onMouseDown={(e) => handleMouseDown(e, element.id)}
              >
                <div
                  className="flex h-full w-full items-center pointer-events-none"
                  style={{
                    fontSize: `${element.style.fontSize}px`,
                    fontWeight: element.style.fontWeight,
                    color: element.style.color,
                    textAlign: element.style.textAlign,
                    fontFamily: branding.bodyFont,
                    justifyContent:
                      element.style.textAlign === "center"
                        ? "center"
                        : element.style.textAlign === "right"
                          ? "flex-end"
                          : "flex-start",
                  }}
                >
                  {element.content}
                </div>

                {activeElement === element.id && !dragState.isDragging && (
                  <div className="absolute right-0 top-0 flex -translate-y-1/2 translate-x-1/2 space-x-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6 rounded-full bg-background shadow-sm"
                      onMouseDown={(e) => {
                        e.stopPropagation()
                        handleMouseDown(e, element.id)
                      }}
                    >
                      <Move className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6 rounded-full bg-background shadow-sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRemoveElement(element.id)
                      }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            ))}

            {/* Add Text Button */}
            <Dialog open={isAddTextDialogOpen} onOpenChange={setIsAddTextDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="absolute bottom-4 right-4 gap-2" style={{ zIndex: 20 }}>
                  <Plus className="h-4 w-4" />
                  Add Text
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Text Element</DialogTitle>
                  <DialogDescription>Add a new text element to the title page.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="text-type">Text Type</Label>
                    <Select value={newTextType} onValueChange={(value: any) => setNewTextType(value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select text type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="text">Text</SelectItem>
                        <SelectItem value="subtitle">Subtitle</SelectItem>
                        <SelectItem value="date">Date</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="text-content">Content</Label>
                    <Input
                      id="text-content"
                      value={newTextContent}
                      onChange={(e) => setNewTextContent(e.target.value)}
                      placeholder="Enter text content"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddTextDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddTextElement}>Add Text</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </Card>
      </div>

      {/* Properties Panel */}
      <div className="w-80 border-l bg-muted/40 p-4">
        <h3 className="mb-4 font-medium" style={{ fontFamily: branding.headingFont }}>
          Title Page Settings
        </h3>

        <Tabs defaultValue="background" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="background">Background</TabsTrigger>
            <TabsTrigger value="title">Title</TabsTrigger>
            <TabsTrigger value="elements">Elements</TabsTrigger>
          </TabsList>

          <TabsContent value="background" className="space-y-4">
            <div className="space-y-3">
              <Label>Background Image Position</Label>
              <Select
                value={titleSettings?.backgroundImagePosition}
                onValueChange={(value: any) => updateTitlePageSettings(sectionId, { backgroundImagePosition: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select position" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full Background</SelectItem>
                  <SelectItem value="left">Left Half</SelectItem>
                  <SelectItem value="right">Right Half</SelectItem>
                  <SelectItem value="top">Top Half</SelectItem>
                  <SelectItem value="bottom">Bottom Half</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Background Image Size</Label>
              <Select
                value={titleSettings?.backgroundImageSize}
                onValueChange={(value: any) => updateTitlePageSettings(sectionId, { backgroundImageSize: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cover">Cover</SelectItem>
                  <SelectItem value="contain">Contain</SelectItem>
                  <SelectItem value="stretch">Stretch</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Background Opacity: {titleSettings?.backgroundImageOpacity}%</Label>
              <Slider
                value={[titleSettings?.backgroundImageOpacity || 0]}
                onValueChange={(value) => updateTitlePageSettings(sectionId, { backgroundImageOpacity: value[0] })}
                max={100}
                min={0}
                step={5}
                className="w-full"
              />
            </div>
          </TabsContent>

          <TabsContent value="title" className="space-y-4">
            <div className="space-y-3">
              <Label>Font Size</Label>
              <Select
                value={titleSettings?.reportTitleStyle.fontSize}
                onValueChange={(value) =>
                  updateTitlePageSettings(sectionId, {
                    reportTitleStyle: { ...titleSettings?.reportTitleStyle, fontSize: value },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24">24px</SelectItem>
                  <SelectItem value="28">28px</SelectItem>
                  <SelectItem value="32">32px</SelectItem>
                  <SelectItem value="36">36px</SelectItem>
                  <SelectItem value="40">40px</SelectItem>
                  <SelectItem value="48">48px</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Font Weight</Label>
              <Select
                value={titleSettings?.reportTitleStyle.fontWeight}
                onValueChange={(value) =>
                  updateTitlePageSettings(sectionId, {
                    reportTitleStyle: { ...titleSettings?.reportTitleStyle, fontWeight: value },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select weight" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="semibold">Semibold</SelectItem>
                  <SelectItem value="bold">Bold</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Text Alignment</Label>
              <Select
                value={titleSettings?.reportTitleStyle.textAlign}
                onValueChange={(value: any) =>
                  updateTitlePageSettings(sectionId, {
                    reportTitleStyle: { ...titleSettings?.reportTitleStyle, textAlign: value },
                  })
                }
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
            </div>

            <div className="space-y-3">
              <Label>Text Color</Label>
              <Input
                type="color"
                value={titleSettings?.reportTitleStyle.color}
                onChange={(e) =>
                  updateTitlePageSettings(sectionId, {
                    reportTitleStyle: { ...titleSettings?.reportTitleStyle, color: e.target.value },
                  })
                }
                className="h-10 w-full"
              />
            </div>
          </TabsContent>

          <TabsContent value="elements" className="space-y-4">
            {activeElement && activeElement !== "report-title" && (
              <>
                {(() => {
                  const element = titleSettings?.customElements.find((el) => el.id === activeElement)
                  if (!element) return null

                  return (
                    <div className="space-y-4 rounded-lg border p-4">
                      <h4 className="font-medium">Edit Element</h4>

                      <div className="space-y-3">
                        <Label>Content</Label>
                        <Input
                          value={element.content}
                          onChange={(e) => updateTitlePageElement(sectionId, element.id, { content: e.target.value })}
                          placeholder="Enter content"
                        />
                      </div>

                      <div className="space-y-3">
                        <Label>Font Size</Label>
                        <Select
                          value={element.style.fontSize}
                          onValueChange={(value) =>
                            updateTitlePageElement(sectionId, element.id, {
                              style: { ...element.style, fontSize: value },
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="12">12px</SelectItem>
                            <SelectItem value="14">14px</SelectItem>
                            <SelectItem value="16">16px</SelectItem>
                            <SelectItem value="18">18px</SelectItem>
                            <SelectItem value="20">20px</SelectItem>
                            <SelectItem value="24">24px</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <Label>Font Weight</Label>
                        <Select
                          value={element.style.fontWeight}
                          onValueChange={(value) =>
                            updateTitlePageElement(sectionId, element.id, {
                              style: { ...element.style, fontWeight: value },
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select weight" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="normal">Normal</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="semibold">Semibold</SelectItem>
                            <SelectItem value="bold">Bold</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <Label>Text Alignment</Label>
                        <Select
                          value={element.style.textAlign}
                          onValueChange={(value: any) =>
                            updateTitlePageElement(sectionId, element.id, {
                              style: { ...element.style, textAlign: value },
                            })
                          }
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
                      </div>

                      <div className="space-y-3">
                        <Label>Text Color</Label>
                        <Input
                          type="color"
                          value={element.style.color}
                          onChange={(e) =>
                            updateTitlePageElement(sectionId, element.id, {
                              style: { ...element.style, color: e.target.value },
                            })
                          }
                          className="h-10 w-full"
                        />
                      </div>
                    </div>
                  )
                })()}
              </>
            )}

            {!activeElement && (
              <div className="text-center text-muted-foreground">
                <Type className="mx-auto h-8 w-8" />
                <p className="mt-2">Select an element to edit its properties</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
