import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container flex h-16 items-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-lg font-semibold">Statement Builder</h1>
          <nav className="ml-auto flex gap-4">
            <Link href="/templates" className="text-sm font-medium transition-colors hover:text-primary">
              Templates
            </Link>
            <Link href="/builder" className="text-sm font-medium transition-colors hover:text-primary">
              Builder
            </Link>
            <Link href="/settings" className="text-sm font-medium transition-colors hover:text-primary">
              Settings
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="container grid items-center gap-6 pb-8 pt-6 md:py-10">
          <div className="flex max-w-[980px] flex-col items-start gap-2">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-4xl">Statement Builder</h1>
            <p className="text-lg text-muted-foreground">
              Create custom portfolio statements for your clients without development resources.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Templates</CardTitle>
                <CardDescription>Browse and manage statement templates</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Access pre-built templates or create your own custom designs.</p>
              </CardContent>
              <CardFooter>
                <Link href="/templates" className="w-full">
                  <Button className="w-full">View Templates</Button>
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Builder</CardTitle>
                <CardDescription>Create and edit statement templates</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Use our visual editor to design custom statements for your clients.</p>
              </CardContent>
              <CardFooter>
                <Link href="/builder" className="w-full">
                  <Button className="w-full">Open Builder</Button>
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Generation</CardTitle>
                <CardDescription>Generate statements for clients</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Generate statements for individual clients or in bulk.</p>
              </CardContent>
              <CardFooter>
                <Link href="/generation" className="w-full">
                  <Button className="w-full">Generate Statements</Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
