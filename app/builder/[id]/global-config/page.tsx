"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MainNav } from "@/components/main-nav"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutSetup } from "@/components/global-config/layout-setup"
import { HeaderFooterSetup } from "@/components/global-config/header-footer-setup"
import { BrandingSetup } from "@/components/global-config/branding-setup"
import { ColorThemeSetup } from "@/components/global-config/color-theme-setup"
import { PaginationSetup } from "@/components/global-config/pagination-setup"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { useGlobalConfig } from "@/contexts/global-config-context"
import { GlobalConfigPreview } from "@/components/global-config/global-config-preview"

export default function GlobalConfigPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("layout")
  const { resetConfig } = useGlobalConfig()

  const handleSave = () => {
    // In a real app, save the configuration
    router.push(`/builder/${params.id}`)
  }

  const handleCancel = () => {
    router.push(`/builder/${params.id}`)
  }

  const handleReset = () => {
    resetConfig()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <MainNav />
            <div className="h-6 w-px bg-muted" />
            <Button variant="ghost" size="sm" onClick={handleCancel} className="gap-1">
              <ArrowLeft className="h-4 w-4" />
              Back to Editor
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleReset}>
              Reset to Default
            </Button>
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        </div>
      </header>
      <main className="flex-1 p-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-6 text-2xl font-bold">Global Configuration</h1>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="layout">Layout</TabsTrigger>
                  <TabsTrigger value="header-footer">Header & Footer</TabsTrigger>
                  <TabsTrigger value="branding">Branding</TabsTrigger>
                  <TabsTrigger value="color-theme">Color Theme</TabsTrigger>
                  <TabsTrigger value="pagination">Pagination</TabsTrigger>
                </TabsList>
                <TabsContent value="layout" className="mt-6">
                  <LayoutSetup />
                </TabsContent>
                <TabsContent value="header-footer" className="mt-6">
                  <HeaderFooterSetup />
                </TabsContent>
                <TabsContent value="branding" className="mt-6">
                  <BrandingSetup />
                </TabsContent>
                <TabsContent value="color-theme" className="mt-6">
                  <ColorThemeSetup />
                </TabsContent>
                <TabsContent value="pagination" className="mt-6">
                  <PaginationSetup />
                </TabsContent>
              </Tabs>
            </div>

            <div className="sticky top-6 h-fit">
              <h2 className="mb-4 text-lg font-medium">Live Preview</h2>
              <GlobalConfigPreview />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
