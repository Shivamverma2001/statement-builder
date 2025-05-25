"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { useGlobalConfig } from "@/contexts/global-config-context"
import { Move, X, Plus, GripVertical, Trash2, Edit2, Upload, ImageIcon } from "lucide-react"
import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Add the selectedComponent prop to the component interface
interface IndexPageCanvasProps {
  sectionId: string
  selectedComponent?: string | null
}

// Update the function signature to accept the selectedComponent prop
export function IndexPageCanvas({ sectionId, selectedComponent }: IndexPageCanvasProps) {
  const {
    config,
    updateIndexPageSettings,
    addIndexPageElement,
    updateIndexPageElement,
    removeIndexPageElement,
    addIndexTableEntry,
    updateIndexTableEntry,
    removeIndexTableEntry,
    reorderIndexTableEntries,
  } = useGlobalConfig()

  const canvasRef = useRef<HTMLDivElement>(null)
  const [activeElement, setActiveElement] = useState<string | null>(null)
  const [movingElement, setMovingElement] = useState<string | null>(null)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })
  const [elementStartPos, setElementStartPos] = useState({ x: 0, y: 0 })

  // Dialog states
  const [isAddEntryDialogOpen, setIsAddEntryDialogOpen] = useState(false)
  const [isEditEntryDialogOpen, setIsEditEntryDialogOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<any>(null)
  const [newEntryTitle, setNewEntryTitle] = useState("")
  const [newEntryPageNumber, setNewEntryPageNumber] = useState(1)
  const [newEntryLevel, setNewEntryLevel] = useState(1)

  // Find the section and its index settings
  const section = config.sections.find((s) => s.id === sectionId)
  const indexSettings = section?.indexPageSettings

  // Use a ref to track the previous selectedComponent value
  const prevSelectedComponentRef = useRef<string | null>(null)

  // Handle adding a component when selectedComponent changes
  useEffect(() => {
    // Only process if there's a selected component and it's different from the previous one
    if (selectedComponent && selectedComponent !== prevSelectedComponentRef.current && indexSettings) {
      // Add the component as a custom element
      addIndexPageElement(sectionId, {
        type: "text",
        content: `New ${selectedComponent} element`,
        position: {
          x: 100,
          y: 300,
          width: 200,
          height: 50,
        },
        style: {
          fontSize: "14",
          fontWeight: "normal",
          color: config.colorTheme.bodyTextColor,
          textAlign: "left",
        },
      })

      // Update the ref to the current selectedComponent
      prevSelectedComponentRef.current = selectedComponent
    }
  }, [selectedComponent, sectionId, addIndexPageElement, config.colorTheme.bodyTextColor, indexSettings])

  // If indexSettings is not available, show a loading message
  if (!indexSettings) {
    return <div className="p-4">Loading index settings...</div>
  }

  const handleMouseDown = (e: React.MouseEvent, elementId: string, elementType: "title" | "content" | "custom") => {
    e.preventDefault()
    e.stopPropagation()

    const element =
      elementType === "title"
        ? { id: "title", position: indexSettings.titlePosition }
        : elementType === "content"
          ? { id: "content", position: indexSettings.contentPosition }
          : indexSettings.customElements.find((el) => el.id === elementId)

    if (!element) return

    setStartPos({ x: e.clientX, y: e.clientY })
    setElementStartPos({ x: element.position.x, y: element.position.y })
    setMovingElement(elementId)
    setActiveElement(elementId)

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (movingElement && canvasRef.current) {
      const canvasRect = canvasRef.current.getBoundingClientRect()
      const deltaX = e.clientX - startPos.x
      const deltaY = e.clientY - startPos.y

      const newX = Math.max(0, Math.min(canvasRect.width - 100, elementStartPos.x + deltaX))
      const newY = Math.max(0, Math.min(canvasRect.height - 100, elementStartPos.y + deltaY))

      if (movingElement === "title") {
        updateIndexPageSettings(sectionId, {
          titlePosition: {
            ...indexSettings.titlePosition,
            x: newX,
            y: newY,
          },
        })
      } else if (movingElement === "content") {
        updateIndexPageSettings(sectionId, {
          contentPosition: {
            ...indexSettings.contentPosition,
            x: newX,
            y: newY,
          },
        })
      } else {
        updateIndexPageElement(sectionId, movingElement, {
          position: {
            ...indexSettings.customElements.find((el) => el.id === movingElement)?.position!,
            x: newX,
            y: newY,
          },
        })
      }
    }
  }

  const handleMouseUp = () => {
    setMovingElement(null)
    document.removeEventListener("mousemove", handleMouseMove)
    document.removeEventListener("mouseup", handleMouseUp)
  }

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return

    const items = Array.from(indexSettings.tableEntries)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    reorderIndexTableEntries(sectionId, items)
  }

  const handleAddEntry = () => {
    if (newEntryTitle.trim()) {
      addIndexTableEntry(sectionId, {
        title: newEntryTitle.trim(),
        pageNumber: newEntryPageNumber,
        level: newEntryLevel,
        enabled: true,
      })
      setNewEntryTitle("")
      setNewEntryPageNumber(1)
      setNewEntryLevel(1)
      setIsAddEntryDialogOpen(false)
    }
  }

  const handleEditEntry = () => {
    if (editingEntry && newEntryTitle.trim()) {
      updateIndexTableEntry(sectionId, editingEntry.id, {
        title: newEntryTitle.trim(),
        pageNumber: newEntryPageNumber,
        level: newEntryLevel,
      })
      setEditingEntry(null)
      setNewEntryTitle("")
      setNewEntryPageNumber(1)
      setNewEntryLevel(1)
      setIsEditEntryDialogOpen(false)
    }
  }

  const openEditDialog = (entry: any) => {
    setEditingEntry(entry)
    setNewEntryTitle(entry.title)
    setNewEntryPageNumber(entry.pageNumber)
    setNewEntryLevel(entry.level)
    setIsEditEntryDialogOpen(true)
  }

  // Handle image uploads
  const handleBackgroundImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        updateIndexPageSettings(sectionId, {
          backgroundImage: event.target?.result as string,
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleLayoutImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        updateIndexPageSettings(sectionId, {
          layoutImage: event.target?.result as string,
        })
      }
      reader.readAsDataURL(file)
    }
  }

  // Get page style
  const getPageStyle = () => {
    let width, height

    switch (config.layout.pageSize) {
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

    if (config.layout.orientation === "landscape") {
      ;[width, height] = [height, width]
    }

    const scale = 0.8

    return {
      width: `${width * scale}mm`,
      height: `${height * scale}mm`,
      padding: `${config.layout.margins}px`,
      backgroundColor: config.colorTheme.backgroundColor,
      margin: "0 auto",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      position: "relative" as const,
      minHeight: "600px",
      overflow: "hidden",
    }
  }

  // Get background image style
  const getBackgroundImageStyle = () => {
    if (!indexSettings.backgroundImage) return {}

    const opacity = indexSettings.backgroundImageOpacity / 100

    let backgroundPosition = "center"
    let backgroundSize = indexSettings.backgroundImageSize || "cover"

    switch (indexSettings.backgroundImagePosition) {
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
      backgroundImage: `url(${indexSettings.backgroundImage})`,
      backgroundPosition,
      backgroundSize,
      backgroundRepeat: "no-repeat",
      opacity,
    }
  }

  // Get layout image style
  const getLayoutImageStyle = () => {
    if (!indexSettings.layoutImage || indexSettings.layoutStyle === "text-only") return null

    const isImageLeft = indexSettings.layoutStyle === "image-left"
    const opacity = indexSettings.layoutImageOpacity / 100

    return {
      position: "absolute" as const,
      top: 0,
      [isImageLeft ? "left" : "right"]: 0,
      width: "50%",
      height: "100%",
      backgroundImage: `url(${indexSettings.layoutImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      opacity,
      zIndex: 1,
    }
  }

  // Adjust content position based on layout
  const getAdjustedContentPosition = () => {
    if (indexSettings.layoutStyle === "text-only") {
      return indexSettings.contentPosition
    }

    const isImageLeft = indexSettings.layoutStyle === "image-left"
    const pageWidth = 210 * 0.8 * 3.779527559 // Convert mm to px
    const halfWidth = pageWidth / 2

    return {
      ...indexSettings.contentPosition,
      x: isImageLeft ? halfWidth + 20 : indexSettings.contentPosition.x,
      width: Math.min(indexSettings.contentPosition.width, halfWidth - 40),
    }
  }

  const getAdjustedTitlePosition = () => {
    if (indexSettings.layoutStyle === "text-only") {
      return indexSettings.titlePosition
    }

    const isImageLeft = indexSettings.layoutStyle === "image-left"
    const pageWidth = 210 * 0.8 * 3.779527559 // Convert mm to px
    const halfWidth = pageWidth / 2

    return {
      ...indexSettings.titlePosition,
      x: isImageLeft ? halfWidth + 20 : indexSettings.titlePosition.x,
      width: Math.min(indexSettings.titlePosition.width, halfWidth - 40),
    }
  }

  return (
    <div className="flex h-full gap-6">
      {/* Canvas */}
      <div className="flex-1">
        <Card className="h-full overflow-auto p-6">
          <div ref={canvasRef} style={getPageStyle()} className="rounded-lg border">
            {/* Background Image */}
            {indexSettings.backgroundImage && (
              <div className="absolute inset-0 rounded-lg pointer-events-none" style={getBackgroundImageStyle()} />
            )}

            {/* Layout Image */}
            {indexSettings.layoutImage && indexSettings.layoutStyle !== "text-only" && (
              <div className="pointer-events-none" style={getLayoutImageStyle()} />
            )}

            {/* Title */}
            <div
              style={{
                position: "absolute",
                left: `${getAdjustedTitlePosition().x}px`,
                top: `${getAdjustedTitlePosition().y}px`,
                width: `${getAdjustedTitlePosition().width}px`,
                height: `${getAdjustedTitlePosition().height}px`,
                border: activeElement === "title" ? `2px solid ${config.colorTheme.primaryColor}` : "none",
                cursor: movingElement === "title" ? "move" : "default",
                padding: "8px",
                zIndex: 2,
              }}
              onClick={() => setActiveElement("title")}
            >
              <h1
                style={{
                  fontSize: `${indexSettings.titleStyle.fontSize}px`,
                  fontWeight: indexSettings.titleStyle.fontWeight as any,
                  color: indexSettings.titleStyle.color,
                  textAlign: indexSettings.titleStyle.textAlign,
                  fontFamily: config.branding.headingFont,
                }}
              >
                Table of Contents
              </h1>

              {activeElement === "title" && (
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-background shadow-sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleMouseDown(e, "title", "title")
                  }}
                >
                  <Move className="h-3 w-3" />
                </Button>
              )}
            </div>

            {/* Content */}
            <div
              style={{
                position: "absolute",
                left: `${getAdjustedContentPosition().x}px`,
                top: `${getAdjustedContentPosition().y}px`,
                width: `${getAdjustedContentPosition().width}px`,
                height: `${getAdjustedContentPosition().height}px`,
                border: activeElement === "content" ? `2px solid ${config.colorTheme.primaryColor}` : "none",
                cursor: movingElement === "content" ? "move" : "default",
                padding: "8px",
                overflow: "auto",
                zIndex: 2,
              }}
              onClick={() => setActiveElement("content")}
            >
              <div
                style={{
                  fontSize: `${indexSettings.contentStyle.fontSize}px`,
                  fontWeight: indexSettings.contentStyle.fontWeight as any,
                  color: indexSettings.contentStyle.color,
                  lineHeight: indexSettings.contentStyle.lineHeight,
                  fontFamily: config.branding.bodyFont,
                }}
              >
                {indexSettings.tableEntries
                  .filter((entry) => entry.enabled)
                  .map((entry, index) => (
                    <div
                      key={entry.id}
                      style={{
                        marginBottom: `${indexSettings.contentStyle.spacing}px`,
                        paddingLeft: `${(entry.level - 1) * 20}px`,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                      }}
                    >
                      <span>{entry.title}</span>
                      <span
                        style={{
                          flexGrow: 1,
                          borderBottom: "1px dotted currentColor",
                          margin: "0 8px",
                          minWidth: "20px",
                        }}
                      />
                      <span>{entry.pageNumber}</span>
                    </div>
                  ))}
              </div>

              {activeElement === "content" && (
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-background shadow-sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleMouseDown(e, "content", "content")
                  }}
                >
                  <Move className="h-3 w-3" />
                </Button>
              )}
            </div>

            {/* Custom Elements */}
            {indexSettings.customElements.map((element) => (
              <div
                key={element.id}
                style={{
                  position: "absolute",
                  left: `${element.position.x}px`,
                  top: `${element.position.y}px`,
                  width: `${element.position.width}px`,
                  height: `${element.position.height}px`,
                  border: activeElement === element.id ? `2px solid ${config.colorTheme.primaryColor}` : "none",
                  cursor: movingElement === element.id ? "move" : "default",
                  padding: "8px",
                  zIndex: 2,
                }}
                onClick={() => setActiveElement(element.id)}
              >
                <p
                  style={{
                    fontSize: `${element.style.fontSize}px`,
                    fontWeight: element.style.fontWeight as any,
                    color: element.style.color,
                    textAlign: element.style.textAlign,
                    fontFamily: config.branding.bodyFont,
                  }}
                >
                  {element.content}
                </p>

                {activeElement === element.id && (
                  <div className="absolute -right-2 -top-2 flex space-x-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6 rounded-full bg-background shadow-sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleMouseDown(e, element.id, "custom")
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
                        removeIndexPageElement(sectionId, element.id)
                        setActiveElement(null)
                      }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Settings Panel */}
      <div className="w-80">
        <Card className="h-full p-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Index Page Settings</h3>
          </div>

          <Tabs defaultValue="background" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="background">Background</TabsTrigger>
              <TabsTrigger value="layout">Layout</TabsTrigger>
              <TabsTrigger value="title">Title</TabsTrigger>
              <TabsTrigger value="entries">Entries</TabsTrigger>
            </TabsList>

            <TabsContent value="background" className="space-y-4">
              <div className="space-y-2">
                <Label>Background Image</Label>
                <div className="flex gap-2">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleBackgroundImageUpload}
                    className="hidden"
                    id="bg-image-upload"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => document.getElementById("bg-image-upload")?.click()}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Background Image
                  </Button>
                  {indexSettings.backgroundImage && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateIndexPageSettings(sectionId, { backgroundImage: null })}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>

              {indexSettings.backgroundImage && (
                <>
                  <div className="space-y-2">
                    <Label>Background Position</Label>
                    <Select
                      value={indexSettings.backgroundImagePosition}
                      onValueChange={(value: any) =>
                        updateIndexPageSettings(sectionId, { backgroundImagePosition: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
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

                  <div className="space-y-2">
                    <Label>Background Size</Label>
                    <Select
                      value={indexSettings.backgroundImageSize}
                      onValueChange={(value: any) => updateIndexPageSettings(sectionId, { backgroundImageSize: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cover">Cover</SelectItem>
                        <SelectItem value="contain">Contain</SelectItem>
                        <SelectItem value="stretch">Stretch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Background Opacity: {indexSettings.backgroundImageOpacity}%</Label>
                    <Slider
                      value={[indexSettings.backgroundImageOpacity]}
                      onValueChange={(value) =>
                        updateIndexPageSettings(sectionId, { backgroundImageOpacity: value[0] })
                      }
                      min={0}
                      max={100}
                      step={5}
                    />
                  </div>
                </>
              )}
            </TabsContent>

            <TabsContent value="layout" className="space-y-4">
              <div className="space-y-2">
                <Label>Layout Style</Label>
                <Select
                  value={indexSettings.layoutStyle}
                  onValueChange={(value: any) => updateIndexPageSettings(sectionId, { layoutStyle: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text-only">Text Only</SelectItem>
                    <SelectItem value="image-left">Image Left, Table Right</SelectItem>
                    <SelectItem value="image-right">Image Right, Table Left</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {indexSettings.layoutStyle !== "text-only" && (
                <>
                  <div className="space-y-2">
                    <Label>Layout Image</Label>
                    <div className="flex gap-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleLayoutImageUpload}
                        className="hidden"
                        id="layout-image-upload"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => document.getElementById("layout-image-upload")?.click()}
                      >
                        <ImageIcon className="mr-2 h-4 w-4" />
                        Upload Layout Image
                      </Button>
                      {indexSettings.layoutImage && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateIndexPageSettings(sectionId, { layoutImage: null })}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  {indexSettings.layoutImage && (
                    <div className="space-y-2">
                      <Label>Layout Image Opacity: {indexSettings.layoutImageOpacity}%</Label>
                      <Slider
                        value={[indexSettings.layoutImageOpacity]}
                        onValueChange={(value) => updateIndexPageSettings(sectionId, { layoutImageOpacity: value[0] })}
                        min={0}
                        max={100}
                        step={5}
                      />
                    </div>
                  )}
                </>
              )}
            </TabsContent>

            <TabsContent value="title" className="space-y-4">
              <div className="space-y-2">
                <Label>Font Size</Label>
                <Slider
                  value={[Number.parseInt(indexSettings.titleStyle.fontSize)]}
                  onValueChange={(value) =>
                    updateIndexPageSettings(sectionId, {
                      titleStyle: { ...indexSettings.titleStyle, fontSize: value[0].toString() },
                    })
                  }
                  min={16}
                  max={48}
                  step={1}
                />
                <span className="text-sm text-muted-foreground">{indexSettings.titleStyle.fontSize}px</span>
              </div>

              <div className="space-y-2">
                <Label>Font Weight</Label>
                <Select
                  value={indexSettings.titleStyle.fontWeight}
                  onValueChange={(value) =>
                    updateIndexPageSettings(sectionId, {
                      titleStyle: { ...indexSettings.titleStyle, fontWeight: value },
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="semibold">Semibold</SelectItem>
                    <SelectItem value="bold">Bold</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Text Align</Label>
                <Select
                  value={indexSettings.titleStyle.textAlign}
                  onValueChange={(value: "left" | "center" | "right") =>
                    updateIndexPageSettings(sectionId, {
                      titleStyle: { ...indexSettings.titleStyle, textAlign: value },
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="left">Left</SelectItem>
                    <SelectItem value="center">Center</SelectItem>
                    <SelectItem value="right">Right</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Color</Label>
                <Input
                  type="color"
                  value={indexSettings.titleStyle.color}
                  onChange={(e) =>
                    updateIndexPageSettings(sectionId, {
                      titleStyle: { ...indexSettings.titleStyle, color: e.target.value },
                    })
                  }
                />
              </div>
            </TabsContent>

            <TabsContent value="entries" className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Table Entries</Label>
                <Button size="sm" onClick={() => setIsAddEntryDialogOpen(true)}>
                  <Plus className="mr-1 h-3 w-3" />
                  Add Entry
                </Button>
              </div>

              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="entries">
                  {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                      {indexSettings.tableEntries.map((entry, index) => (
                        <Draggable key={entry.id} draggableId={entry.id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className="flex items-center gap-2 rounded-md border p-2"
                            >
                              <div {...provided.dragHandleProps}>
                                <GripVertical className="h-4 w-4 text-muted-foreground" />
                              </div>
                              <Switch
                                checked={entry.enabled}
                                onCheckedChange={(checked) =>
                                  updateIndexTableEntry(sectionId, entry.id, { enabled: checked })
                                }
                              />
                              <div className="flex-1">
                                <div
                                  className="text-sm font-medium"
                                  style={{ paddingLeft: `${(entry.level - 1) * 16}px` }}
                                >
                                  {entry.title}
                                </div>
                                <div className="text-xs text-muted-foreground">Page {entry.pageNumber}</div>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => openEditDialog(entry)}
                              >
                                <Edit2 className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => removeIndexTableEntry(sectionId, entry.id)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      {/* Add Entry Dialog */}
      <Dialog open={isAddEntryDialogOpen} onOpenChange={setIsAddEntryDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Table Entry</DialogTitle>
            <DialogDescription>Add a new entry to the table of contents.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="entry-title">Title</Label>
              <Input
                id="entry-title"
                value={newEntryTitle}
                onChange={(e) => setNewEntryTitle(e.target.value)}
                placeholder="Enter entry title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="entry-page">Page Number</Label>
              <Input
                id="entry-page"
                type="number"
                value={newEntryPageNumber}
                onChange={(e) => setNewEntryPageNumber(Number.parseInt(e.target.value) || 1)}
                min={1}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="entry-level">Indentation Level</Label>
              <Select
                value={newEntryLevel.toString()}
                onValueChange={(value) => setNewEntryLevel(Number.parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Level 1 (No indent)</SelectItem>
                  <SelectItem value="2">Level 2 (1 indent)</SelectItem>
                  <SelectItem value="3">Level 3 (2 indents)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddEntryDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddEntry}>Add Entry</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Entry Dialog */}
      <Dialog open={isEditEntryDialogOpen} onOpenChange={setIsEditEntryDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Table Entry</DialogTitle>
            <DialogDescription>Update the entry details.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-entry-title">Title</Label>
              <Input
                id="edit-entry-title"
                value={newEntryTitle}
                onChange={(e) => setNewEntryTitle(e.target.value)}
                placeholder="Enter entry title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-entry-page">Page Number</Label>
              <Input
                id="edit-entry-page"
                type="number"
                value={newEntryPageNumber}
                onChange={(e) => setNewEntryPageNumber(Number.parseInt(e.target.value) || 1)}
                min={1}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-entry-level">Indentation Level</Label>
              <Select
                value={newEntryLevel.toString()}
                onValueChange={(value) => setNewEntryLevel(Number.parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Level 1 (No indent)</SelectItem>
                  <SelectItem value="2">Level 2 (1 indent)</SelectItem>
                  <SelectItem value="3">Level 3 (2 indents)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditEntryDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditEntry}>Update Entry</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
