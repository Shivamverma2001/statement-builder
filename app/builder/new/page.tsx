"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MainNav } from "@/components/main-nav"

export default function NewTemplatePage() {
  const router = useRouter()
  const [templateName, setTemplateName] = useState("")
  const [templateDescription, setTemplateDescription] = useState("")

  const handleCreateTemplate = () => {
    // In a real app, we would create the template in the database
    // For now, we'll just navigate to the builder with a dummy ID
    router.push("/builder/new-template")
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
          <h1 className="text-2xl font-bold">Create New Template</h1>
          <div className="mt-6 max-w-3xl">
            <Card>
              <CardHeader>
                <CardTitle>Template Details</CardTitle>
                <CardDescription>Provide basic information about your new template.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Template Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Quarterly Performance Report"
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Input
                    id="description"
                    placeholder="Brief description of this template"
                    value={templateDescription}
                    onChange={(e) => setTemplateDescription(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleCreateTemplate} disabled={!templateName}>
                  Continue to Editor
                </Button>
              </CardFooter>
            </Card>
            <div className="mt-8">
              <h2 className="text-lg font-medium">Start from a Template</h2>
              <p className="text-sm text-muted-foreground">
                Choose a system template as a starting point for your new template.
              </p>
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    id: 1,
                    title: "Blank Template",
                    description: "Start from scratch with an empty template",
                    thumbnail: "/placeholder.svg?height=120&width=200&query=blank+document+template",
                  },
                  {
                    id: 2,
                    title: "Quarterly Report",
                    description: "Standard quarterly performance report",
                    thumbnail: "/quarterly-report-document.png",
                  },
                  {
                    id: 3,
                    title: "Monthly Summary",
                    description: "Monthly portfolio summary with key metrics",
                    thumbnail: "/placeholder.svg?height=120&width=200&query=monthly+summary+document",
                  },
                ].map((template) => (
                  <Card key={template.id} className="overflow-hidden">
                    <CardHeader className="p-0">
                      <img
                        alt={template.title}
                        className="aspect-video object-cover"
                        height={120}
                        src={template.thumbnail || "/placeholder.svg"}
                        width={200}
                      />
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardTitle className="text-base">{template.title}</CardTitle>
                      <CardDescription className="text-xs">{template.description}</CardDescription>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => router.push(`/builder/${template.id}`)}
                      >
                        Use This Template
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
