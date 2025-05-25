"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { MainNav } from "@/components/main-nav"
import { SectionCanvas } from "@/components/section-canvas"
import { ComponentLibrary } from "@/components/component-library"
import { PreviewModal } from "@/components/preview-modal"
import { Settings, Plus, GripVertical } from "lucide-react"
import { useRouter } from "next/navigation"
import { useGlobalConfig, type Section } from "@/contexts/global-config-context"
import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function BuilderPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { config, updateSection, addSection, removeSection, reorderSections } = useGlobalConfig()
  const [showPreview, setShowPreview] = useState(false)
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)
  const [templateName, setTemplateName] = useState("Quarterly Performance Report")
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null)
  const [newSectionName, setNewSectionName] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null)
  const [editingSectionName, setEditingSectionName] = useState("")
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [deletingSectionId, setDeletingSectionId] = useState<string | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  // Set the first section as selected by default
  useEffect(() => {
    if (config.sections.length > 0 && !selectedSectionId) {
      setSelectedSectionId(config.sections[0].id)
    }
  }, [config.sections, selectedSectionId])

  const handleGlobalConfig = () => {
    router.push(`/builder/${params.id}/global-config`)
  }

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return

    const items = Array.from(config.sections)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    // Update order property
    const updatedItems = items.map((item, index) => ({
      ...item,
      order: index,
    }))

    reorderSections(updatedItems)
  }

  const handleToggleSection = (sectionId: string, enabled: boolean) => {
    updateSection(sectionId, { enabled })
  }

  const handleAddSection = () => {
    if (newSectionName.trim()) {
      addSection({
        name: newSectionName.trim(),
        type: "custom",
        enabled: true,
        components: [],
      })
      setNewSectionName("")
      setIsAddDialogOpen(false)
    }
  }

  const handleEditSection = () => {
    if (editingSectionId && editingSectionName.trim()) {
      updateSection(editingSectionId, { name: editingSectionName.trim() })
      setEditingSectionId(null)
      setEditingSectionName("")
      setIsEditDialogOpen(false)
    }
  }

  const handleDeleteSection = () => {
    if (deletingSectionId) {
      removeSection(deletingSectionId)
      if (selectedSectionId === deletingSectionId) {
        setSelectedSectionId(config.sections[0]?.id || null)
      }
      setDeletingSectionId(null)
      setIsDeleteDialogOpen(false)
    }
  }

  const openEditDialog = (section: Section) => {
    setEditingSectionId(section.id)
    setEditingSectionName(section.name)
    setIsEditDialogOpen(true)
  }

  const openDeleteDialog = (sectionId: string) => {
    setDeletingSectionId(sectionId)
    setIsDeleteDialogOpen(true)
  }

  // Get the selected section
  const selectedSection = config.sections.find((section) => section.id === selectedSectionId)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <MainNav />
            <div className="h-6 w-px bg-muted" />
            <Input
              className="w-64"
              placeholder="Template name"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              style={{ fontFamily: config.branding.bodyFont }}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleGlobalConfig} title="Global Configuration">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={() => setShowPreview(true)}>
              Preview
            </Button>
            <Button>Save</Button>
          </div>
        </div>
      </header>
      <main className="flex flex-1">
        <div className="w-64 border-r bg-muted/40">
          <div className="flex items-center justify-between border-b p-4">
            <h3 className="font-medium" style={{ fontFamily: config.branding.headingFont }}>
              Sections
            </h3>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" title="Add Custom Section">
                  <Plus className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Custom Section</DialogTitle>
                  <DialogDescription>Create a new custom section for your statement template.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="section-name">Section Name</Label>
                    <Input
                      id="section-name"
                      value={newSectionName}
                      onChange={(e) => setNewSectionName(e.target.value)}
                      placeholder="Enter section name"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddSection}>Add Section</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <ScrollArea className="h-[calc(100vh-4rem)]">
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="sections">
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-1 p-2">
                    {config.sections
                      .sort((a, b) => a.order - b.order)
                      .map((section, index) => (
                        <Draggable key={section.id} draggableId={section.id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`flex flex-col rounded-md border p-2 ${
                                selectedSectionId === section.id ? "border-primary bg-primary/5" : ""
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div
                                  className="flex flex-1 cursor-pointer items-center"
                                  onClick={() => setSelectedSectionId(section.id)}
                                >
                                  <div {...provided.dragHandleProps} className="mr-2">
                                    <GripVertical className="h-4 w-4 text-muted-foreground" />
                                  </div>
                                  <div className="ml-1 flex-1">
                                    <div className="font-medium">{section.name}</div>
                                    <div className="text-xs text-muted-foreground">
                                      {section.type === "predefined" ? "Predefined" : "Custom"}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center">
                                  <Switch
                                    id={`section-toggle-${section.id}`}
                                    checked={section.enabled}
                                    onCheckedChange={(checked) => handleToggleSection(section.id, checked)}
                                    className="ml-2"
                                  />
                                </div>
                              </div>
                              {selectedSectionId === section.id && section.type === "custom" && (
                                <div className="mt-2 flex justify-end space-x-2 border-t pt-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => openEditDialog(section)}
                                    className="h-7 text-xs"
                                  >
                                    Rename
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => openDeleteDialog(section.id)}
                                    className="h-7 text-xs text-destructive"
                                  >
                                    Delete
                                  </Button>
                                </div>
                              )}
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          </ScrollArea>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="border-b bg-muted/20 p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold" style={{ fontFamily: config.branding.headingFont }}>
                {selectedSection ? selectedSection.name : "Select a section"}
              </h2>
              <div className="flex items-center space-x-2">
                <ComponentLibrary onSelectComponent={setSelectedComponent} />
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-6">
            {selectedSectionId ? (
              <SectionCanvas sectionId={selectedSectionId} selectedComponent={selectedComponent} />
            ) : (
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <h3 className="text-lg font-medium">No section selected</h3>
                  <p className="text-muted-foreground">Select a section from the left panel to edit</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Edit Section Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Section</DialogTitle>
            <DialogDescription>Update the name of this custom section.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-section-name">Section Name</Label>
              <Input
                id="edit-section-name"
                value={editingSectionName}
                onChange={(e) => setEditingSectionName(e.target.value)}
                placeholder="Enter section name"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditSection}>Update Section</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Section Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Section</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this section? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIsDeleteDialogOpen(false)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteSection}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {showPreview && <PreviewModal onClose={() => setShowPreview(false)} templateName={templateName} />}
    </div>
  )
}
