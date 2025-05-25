import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MainNav } from "@/components/main-nav"

export default function TemplatesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container flex h-16 items-center px-4 sm:px-6 lg:px-8">
          <MainNav />
        </div>
      </header>
      <main className="flex-1">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Templates</h1>
            <Link href="/builder/new">
              <Button>Create New Template</Button>
            </Link>
          </div>
          <div className="mt-6">
            <div className="flex items-center gap-4">
              <Input className="max-w-sm" placeholder="Search templates..." type="search" />
              <Button variant="outline">Filter</Button>
            </div>
            <Tabs className="mt-6" defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">All Templates</TabsTrigger>
                <TabsTrigger value="my">My Templates</TabsTrigger>
                <TabsTrigger value="shared">Shared With Me</TabsTrigger>
                <TabsTrigger value="system">System Templates</TabsTrigger>
              </TabsList>
              <TabsContent className="mt-6" value="all">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      id: 1,
                      title: "Quarterly Portfolio Performance",
                      lastModified: "2 days ago",
                      thumbnail: "/quarterly-report-document.png",
                    },
                    {
                      id: 2,
                      title: "Monthly Investment Summary",
                      lastModified: "1 week ago",
                      thumbnail: "/placeholder-wnm6e.png",
                    },
                    {
                      id: 3,
                      title: "Annual Portfolio Review",
                      lastModified: "3 weeks ago",
                      thumbnail: "/placeholder.svg?height=200&width=300&query=annual+portfolio+review+document",
                    },
                    {
                      id: 4,
                      title: "Investment Strategy Report",
                      lastModified: "1 month ago",
                      thumbnail: "/placeholder.svg?height=200&width=300&query=investment+strategy+document",
                    },
                    {
                      id: 5,
                      title: "Asset Allocation Analysis",
                      lastModified: "2 months ago",
                      thumbnail: "/placeholder.svg?height=200&width=300&query=asset+allocation+document",
                    },
                  ].map((template) => (
                    <Card key={template.id} className="overflow-hidden">
                      <CardHeader className="p-0">
                        <img
                          alt={template.title}
                          className="aspect-[3/2] object-cover"
                          height={200}
                          src={template.thumbnail || "/placeholder.svg"}
                          width={300}
                        />
                      </CardHeader>
                      <CardContent className="p-4">
                        <CardTitle className="text-lg">{template.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">Last modified: {template.lastModified}</p>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <div className="flex w-full gap-2">
                          <Link href={`/builder/${template.id}`} className="flex-1">
                            <Button variant="outline" className="w-full">
                              Edit
                            </Button>
                          </Link>
                          <Link href={`/generation?template=${template.id}`} className="flex-1">
                            <Button className="w-full">Use</Button>
                          </Link>
                        </div>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="my">
                <div className="rounded-md border p-8 text-center">
                  <h3 className="text-lg font-medium">No custom templates yet</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Create your first template to see it here.</p>
                  <Link href="/builder/new" className="mt-4 inline-block">
                    <Button>Create Template</Button>
                  </Link>
                </div>
              </TabsContent>
              <TabsContent value="shared">
                <div className="rounded-md border p-8 text-center">
                  <h3 className="text-lg font-medium">No shared templates</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Templates shared with you will appear here.</p>
                </div>
              </TabsContent>
              <TabsContent value="system">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      id: 101,
                      title: "Standard Portfolio Report",
                      lastModified: "System Template",
                      thumbnail: "/placeholder.svg?height=200&width=300&query=standard+portfolio+report+document",
                    },
                    {
                      id: 102,
                      title: "Performance Analysis Report",
                      lastModified: "System Template",
                      thumbnail: "/placeholder.svg?height=200&width=300&query=performance+analysis+document",
                    },
                    {
                      id: 103,
                      title: "Investment Holdings Summary",
                      lastModified: "System Template",
                      thumbnail: "/placeholder.svg?height=200&width=300&query=investment+holdings+document",
                    },
                  ].map((template) => (
                    <Card key={template.id} className="overflow-hidden">
                      <CardHeader className="p-0">
                        <img
                          alt={template.title}
                          className="aspect-[3/2] object-cover"
                          height={200}
                          src={template.thumbnail || "/placeholder.svg"}
                          width={300}
                        />
                      </CardHeader>
                      <CardContent className="p-4">
                        <CardTitle className="text-lg">{template.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">{template.lastModified}</p>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <div className="flex w-full gap-2">
                          <Link href={`/builder/new?template=${template.id}`} className="flex-1">
                            <Button variant="outline" className="w-full">
                              Duplicate
                            </Button>
                          </Link>
                          <Link href={`/generation?template=${template.id}`} className="flex-1">
                            <Button className="w-full">Use</Button>
                          </Link>
                        </div>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}
